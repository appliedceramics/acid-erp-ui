import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { UserProfile } from "@shared/schema";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import PhotoEditor from "@/components/molecules/PhotoEditor";
import logoImage from "@assets/ACI_LOGO-400-png_1763027135425.png";
import * as FlagIcons from 'country-flag-icons/react/3x2';

const countries = [
  { code: "US", name: "United States", dialCode: "+1", FlagIcon: FlagIcons.US },
  { code: "HR", name: "Croatia", dialCode: "+385", FlagIcon: FlagIcons.HR },
  { code: "DE", name: "Germany", dialCode: "+49", FlagIcon: FlagIcons.DE },
  { code: "GB", name: "United Kingdom", dialCode: "+44", FlagIcon: FlagIcons.GB },
  { code: "CA", name: "Canada", dialCode: "+1", FlagIcon: FlagIcons.CA },
  { code: "AU", name: "Australia", dialCode: "+61", FlagIcon: FlagIcons.AU },
  { code: "FR", name: "France", dialCode: "+33", FlagIcon: FlagIcons.FR },
  { code: "IT", name: "Italy", dialCode: "+39", FlagIcon: FlagIcons.IT },
  { code: "ES", name: "Spain", dialCode: "+34", FlagIcon: FlagIcons.ES },
  { code: "NL", name: "Netherlands", dialCode: "+31", FlagIcon: FlagIcons.NL },
];

const profileFormSchema = z.object({
  firstName: z.string().optional().transform(val => val || undefined),
  lastName: z.string().optional().transform(val => val || undefined),
  profileImage: z.string().optional().transform(val => val || undefined),
  email: z.string().email("Invalid email address").optional().or(z.literal("")).transform(val => val || undefined),
  altEmail: z.string().email("Invalid email address").optional().or(z.literal("")).transform(val => val || undefined),
  mobileCountryCode: z.string().optional().transform(val => val || undefined),
  mobileNumber: z.string().optional().transform(val => val || undefined),
  shortCode: z.string().max(3, "Short code must be 3 digits or less").optional().transform(val => val || undefined),
});

type ProfileFormData = z.infer<typeof profileFormSchema>;

interface ProfileEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ProfileEditor({ open, onOpenChange }: ProfileEditorProps) {
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string>("");
  const [photoEditorOpen, setPhotoEditorOpen] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>("");

  const { data: profile } = useQuery<UserProfile | null>({
    queryKey: ["/api/user-profile"],
  });

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      profileImage: "",
      email: "",
      altEmail: "",
      mobileCountryCode: "US",
      mobileNumber: "",
      shortCode: "",
    },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        firstName: profile.firstName || "",
        lastName: profile.lastName || "",
        profileImage: profile.profileImage || "",
        email: profile.email || "",
        altEmail: profile.altEmail || "",
        mobileCountryCode: profile.mobileCountryCode || "US",
        mobileNumber: profile.mobileNumber || "",
        shortCode: profile.shortCode || "",
      });
      setImagePreview(profile.profileImage || logoImage);
    } else {
      setImagePreview(logoImage);
    }
  }, [profile, form]);

  const updateProfileMutation = useMutation({
    mutationFn: async (data: ProfileFormData) => {
      return await apiRequest("POST", "/api/user-profile", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-profile"] });
      toast({
        title: "Profile updated",
        description: "Your profile has been updated successfully.",
      });
      onOpenChange(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    updateProfileMutation.mutate(data);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setUploadedImageUrl(result);
        setPhotoEditorOpen(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoEditorSave = (editedImageData: string) => {
    setImagePreview(editedImageData);
    form.setValue("profileImage", editedImageData);
  };

  const selectedCountry = countries.find(
    (c) => c.code === form.watch("mobileCountryCode")
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto" data-testid="dialog-profile-editor">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your personal information and contact details.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Profile Image */}
            <div className="flex flex-col items-center gap-3">
              <Avatar className="h-24 w-24" data-testid="avatar-profile-preview">
                <AvatarImage src={imagePreview} alt="Profile" />
                <AvatarFallback>AC</AvatarFallback>
              </Avatar>
              <FormField
                control={form.control}
                name="profileImage"
                render={() => (
                  <FormItem>
                    <FormLabel>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => document.getElementById("profile-image-input")?.click()}
                        data-testid="button-upload-image"
                      >
                        Change Photo
                      </Button>
                    </FormLabel>
                    <FormControl>
                      <input
                        id="profile-image-input"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                        data-testid="input-profile-image"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* First Name */}
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="John"
                      {...field}
                      data-testid="input-first-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Last Name */}
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Doe"
                      {...field}
                      data-testid="input-last-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="john.doe@example.com"
                      {...field}
                      data-testid="input-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Alt Email */}
            <FormField
              control={form.control}
              name="altEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alternate Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="john.doe.alt@example.com"
                      {...field}
                      data-testid="input-alt-email"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Mobile Number with Country Selector */}
            <div className="space-y-2">
              <FormLabel>Mobile Number</FormLabel>
              <div className="flex gap-2">
                <FormField
                  control={form.control}
                  name="mobileCountryCode"
                  render={({ field }) => (
                    <FormItem className="w-[180px]">
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-country-code">
                            <SelectValue>
                              {selectedCountry && (
                                <span className="flex items-center gap-2">
                                  <selectedCountry.FlagIcon className="w-5 h-4" />
                                  <span className="font-medium">{selectedCountry.code}</span>
                                  <span className="text-muted-foreground">{selectedCountry.dialCode}</span>
                                </span>
                              )}
                            </SelectValue>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem
                              key={country.code}
                              value={country.code}
                              data-testid={`option-country-${country.code}`}
                            >
                              <span className="flex items-center gap-2">
                                <country.FlagIcon className="w-5 h-4" />
                                <span className="font-medium min-w-[2rem]">{country.code}</span>
                                <span>{country.name}</span>
                                <span className="text-muted-foreground">
                                  {country.dialCode}
                                </span>
                              </span>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="mobileNumber"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <div className="relative">
                          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                            {selectedCountry?.dialCode}
                          </div>
                          <Input
                            placeholder="1234567890"
                            className="pl-16"
                            {...field}
                            data-testid="input-mobile-number"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Short Code */}
            <FormField
              control={form.control}
              name="shortCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Short Code (3-digit quick dial)</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="123"
                      maxLength={3}
                      {...field}
                      data-testid="input-short-code"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={updateProfileMutation.isPending}
                data-testid="button-save-profile"
              >
                {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>

      {/* Photo Editor Modal */}
      {uploadedImageUrl && (
        <PhotoEditor
          open={photoEditorOpen}
          onOpenChange={setPhotoEditorOpen}
          imageUrl={uploadedImageUrl}
          onSave={handlePhotoEditorSave}
        />
      )}
    </Dialog>
  );
}
