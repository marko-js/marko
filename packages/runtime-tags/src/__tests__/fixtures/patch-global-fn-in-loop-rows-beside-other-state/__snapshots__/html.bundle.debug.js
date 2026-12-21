// template.marko
const $template = "<button class=toggle> </button><!><!>";
const $walks = " D l%c";
const $setup = [[], ["__tests__/template.marko/effect#1"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#1; D l%;<button class=toggle> </button><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let n = 0;
	const unit = "km";
	const fmt = _resume_scoped((b) => b + unit, "__tests__/template.marko/fn/$fmt#0", $scope0_id);
	_html(`<button class=toggle>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "#text/0", fmt($global$1.brand), 1, 4, 0)}</em>`);
		_fill_global_subscribe("__tests__/template.marko/global/$global_brand#4", $scope0_id);
		_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", 0, 0);
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:unit", unit, 1);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:fmt", fmt, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#2", n);
	_scope($scope0_id, {
		n,
		unit: _unfilled_if() && unit,
		fmt: _unfilled_if() && fmt
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		unit: "3:8",
		fmt: "4:8"
	});
}, 1);
