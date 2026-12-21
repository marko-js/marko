// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !;b%bD ;<!><!><p> </p>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 !__tests__/template.marko/effect#0; ;<button class=r>x</button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 0) && _patch_write($scope1_id, "PatchMarkedWrite:row", row, !_server_guard($scope0_reason, 0));
		_for_of([1, 2], (c) => {
			const $scope2_id = _scope_id();
			_html(`<button class=r>x</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/template.marko/effect#0");
			_patch_write($scope2_id, "PatchWrite:c", c, 1);
			_scope($scope2_id, {
				c,
				_: _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "3:4", { c: "3:8" });
		}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", 0, 0);
		_scope($scope1_id, {
			row,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { row: "2:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", count)}</p>`);
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
