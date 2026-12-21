// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1;D ;<em> </em>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	const unit = [1].map(String)[0];
	_if(() => {
		if ($global$1.show) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "#text/0", $global$1.brand + unit, 1, 4, 0)}</em>`);
			_fill_global_subscribe("__tests__/template.marko/global/$global_brand#2", $scope1_id);
			_unfilled_if() && _patch_write($scope0_id, "PatchWrite:unit", unit);
			_scope($scope1_id, { _: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, $scope0_page, 1, 0, 0, ["__tests__/template.marko/shell#1"]);
	_fill_global_subscribe("__tests__/template.marko/global/$global_show#0", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:unit", unit, 1);
	_scope($scope0_id, { unit: _unfilled_if() && unit }, "__tests__/template.marko", 0, { unit: "1:8" });
}, 1);
