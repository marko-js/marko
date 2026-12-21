// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;b%bD ;<!><!><p> </p>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2 !__tests__/template.marko/effect#0; D ;<button class=r> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_items = _server_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_for_of(input.items, (item, i) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:item_v", item?.v, !$sg__input_items);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:i", i, !$sg__input_items);
		_html(`<button class=r>${_text_mark($scope1_id, "#text/1", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, {
			item_v: item?.v,
			i,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", {
			item_v: ["item.v", "2:6"],
			i: "2:12"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", count)}</p>`);
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
