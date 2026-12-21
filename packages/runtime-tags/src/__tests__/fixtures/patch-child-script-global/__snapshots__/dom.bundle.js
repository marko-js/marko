// tags/badge/index.marko
const $setup__$global_brand__script = _fill_global("b0", _script_patch("b0", ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.log = (el.dataset.log || "") + "[" + $scope.$.brand + "]";
	}
}), "brand");
