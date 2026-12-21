// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 !__tests__/template.marko/effect/bag_items#0,<p>probe</p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const bag = { items: [] };
			_html("<p>probe</p>");
			_script($scope1_id, "__tests__/template.marko/effect/bag_items#0", 0);
			_patch_write($scope1_id, "PatchWrite:bag_items", bag.items, 1);
			_scope($scope1_id, { bag_items: bag.items }, "__tests__/template.marko", "1:2", { bag_items: ["bag.items", "2:10"] });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
