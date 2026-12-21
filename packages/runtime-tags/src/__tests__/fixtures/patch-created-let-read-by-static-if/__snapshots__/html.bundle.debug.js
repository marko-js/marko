// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 !__tests__/template.marko/effect#0; b%;<button>set</button><!><!>",
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3 __tests__/template.marko/setup/count#4;D ;<span> </span>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const items = [1, 2];
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 1;
			_html(`<button>set</button>${_el_mark($scope1_id, "#button/0")}`);
			_if(() => {
				if (items.length) {
					const $scope2_id = _scope_id();
					_html(`<span>${_text_mark($scope2_id, "#text/0", count)}</span>`);
					_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "5:4");
					return 0;
				}
			}, $scope1_id, "#text/1", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#3"], 0, 0);
			_script($scope1_id, "__tests__/template.marko/effect#0");
			!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:items_length", items.length);
			_patch_let($scope1_id, "__tests__/template.marko/fill/count#2", count);
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 0);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:items_length", items.length, 1);
	_scope($scope0_id, { items_length: $ui__input_show && items.length }, "__tests__/template.marko", 0, { items_length: ["items.length", "1:8"] });
}, 1);
