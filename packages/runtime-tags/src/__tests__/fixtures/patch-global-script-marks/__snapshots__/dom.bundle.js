// template.marko
const $setup__$global_brand__script = _fill_global("a1", _script_patch("a1", ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.g = (el.dataset.g || "") + "[" + $scope.$.brand + "]";
	}
}), "brand");
const $input_label__script = _script_patch(_filled_id("a0 a2"), ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.runs = (el.dataset.runs || "") + "(" + $scope.a2 + ")";
	}
});
