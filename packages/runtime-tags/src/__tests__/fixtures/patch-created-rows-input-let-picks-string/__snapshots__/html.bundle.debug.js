// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#1": "__tests__/template.marko/shell#1 __tests__/template.marko/setup/flip+one+two#3!__tests__/template.marko/effect#0;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4 __tests__/template.marko/setup/pick#5;D%c%;<b><!> <!></b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const on = true;
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		let flip = item.start;
		const one = "one";
		const two = "two";
		const pick = flip ? two : one;
		_if(() => {
			if (on) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope2_id, "#text/1", pick, 2)}</b>`);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#4"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_patch_write($scope1_id, "PatchWrite:one", one, 1);
		_patch_write($scope1_id, "PatchWrite:two", two, 1);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
		_filled_guard($scope0_reason, 0) && _patch_let($scope1_id, "__tests__/template.marko/fill/flip#2", flip);
		_scope($scope1_id, {
			one,
			two
		}, "__tests__/template.marko", "2:2", {
			one: "4:10",
			two: "5:10"
		});
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#1", $scope0_reason, 0);
	$ui__input_items && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	_scope($scope0_id, { on: $ui__input_items && on }, "__tests__/template.marko", 0, { on: "1:8" });
}, 1);
