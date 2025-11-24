import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useTranslation } from "react-i18next";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export function TodoSearchBar({ value, onChange }: Props) {
  const { t } = useTranslation();
  return (
    <TextField
      size="small"
      placeholder={t("search")}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      sx={{ minWidth: { xs: "100%", sm: 260 } }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" />
          </InputAdornment>
        ),
      }}
    />
  );
}
