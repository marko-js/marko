// template.marko
const $if_content__setup = _fill_global("a0", _script_patch("a0", ($scope) => {
	{
		const el = document.querySelector("main");
		el.dataset.log = (el.dataset.log || "") + "[" + $scope.$.brand + "]";
	}
}), "brand");
