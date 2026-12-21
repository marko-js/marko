// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 !;b%;<!><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/sel+size_id#4!__tests__/template.marko/effect#0; D ;<button> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const sizes = [{ id: "s" }, { id: "m" }];
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let sel = sizes[0];
			_for_of(sizes, (size) => {
				const $scope2_id = _scope_id();
				_html(`<button${size.id === (sel && sel.id) ? " class=on" : ""}>${_text_mark($scope2_id, "#text/1", size.id, 0, 0, 0)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect#0");
				_patch_write($scope2_id, "PatchWrite:size", size, 1);
				_patch_write($scope2_id, "PatchWrite:size_id", size?.id, 1);
				_scope($scope2_id, {
					size,
					size_id: size?.id,
					_: _scope_with_id($scope1_id)
				}, "__tests__/template.marko", "4:4", {
					size: "4:8",
					size_id: ["size.id", "4:8"]
				});
			}, 0, $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", 0, 0);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:sizes", sizes);
			!$cg__input_show && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:sizes_0", sizes[0]);
			_patch_let($scope1_id, "__tests__/template.marko/fill/sel#2", sel);
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:sizes", sizes, 1);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:sizes_0", sizes[0], 1);
	_scope($scope0_id, {
		sizes: $ui__input_show && sizes,
		sizes_0: $ui__input_show && sizes[0]
	}, "__tests__/template.marko", 0, {
		sizes: "1:8",
		sizes_0: ["sizes[0]", "1:8"]
	});
}, 1);
