import kagglehub
import shutil
import os

path = kagglehub.dataset_download("mlg-ulb/creditcardfraud")

print("Downloaded dataset to:", path)

source = os.path.join(path, "creditcard.csv")

destination = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "dataset",
    "creditcard.csv"
)

shutil.copy2(source, destination)

print("Dataset copied to:", destination)