// tags/brand.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/brand.marko": "__tests__/tags/brand.marko;D ;<b> </b>" });
var brand_default = _template("__tests__/tags/brand.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<b>${_text_mark($scope0_id, "#text/0", $global$2.brand, 1, 4, 0)}</b>`);
	_fill_global_subscribe("__tests__/tags/brand.marko/global/$global_brand#0", $scope0_id);
	_scope($scope0_id, {}, "__tests__/tags/brand.marko", 0);
});

// template.marko
const $template = "<button>t</button><!><!>";
const $walks = " b%c";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b%;<button>t</button><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let on = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (on) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", $global$1.brand, $scope0_page)}</em>`);
			_patch_child(0, "#childScope/1");
			brand_default({});
			_patch_child_end();
			_fill_global_subscribe("__tests__/template.marko/global/$global_brand#2", $scope1_id, 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/on#1", on);
	_scope($scope0_id, { on }, "__tests__/template.marko", 0, { on: "1:6" });
}, 1);
