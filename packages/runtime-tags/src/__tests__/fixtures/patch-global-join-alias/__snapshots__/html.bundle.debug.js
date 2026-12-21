// template.marko
const $template = "<button> </button><p> </p><!><!>";
const $walks = " D lD l%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D lD l%;<button> </button><p> </p><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count + $global$1.suffix)}</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/2", count + $global$1.suffix)}</p>`);
	_if(() => {
		if (count) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", count + $global$1.suffix)}</b>`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_suffix#4", $scope1_id, 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, 1, 0, 0, 1);
	_fill_global_subscribe("__tests__/template.marko/global/$global_suffix#1", $scope0_id, 1);
	_fill_global_subscribe("__tests__/template.marko/global/$global_suffix#2", $scope0_id, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
