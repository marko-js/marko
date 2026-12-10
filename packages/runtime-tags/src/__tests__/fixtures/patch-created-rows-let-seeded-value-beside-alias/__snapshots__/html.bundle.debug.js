// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1;b%b ;<!><!><button>flip</button>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell __tests__/template.marko_2_x#1:7/setup __tests__/template.marko_2_Y#1:8/setup;D%c%lD ;<i><!> <!></i><b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const on = true;
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		let flip = item.start;
		const x = flip ? "X" : "x";
		const Y = x + flip;
		_if(() => {
			if (on) {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "#text/0", item.id, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope2_id, "#text/1", x, 2)}</i><b>${_text_mark($scope2_id, "#text/2", Y)}</b>`);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko_1");
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:on", on);
		_filled_guard($scope0_reason, 0) && _patch_let($scope1_id, "__tests__/template.marko_1_flip#6/fill", flip);
		_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
	}, "id", $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 0);
	$ui__input_items && _patch_write($scope0_id, "PatchWrite:on", on, 1);
	_scope($scope0_id, { on: $ui__input_items && on }, "__tests__/template.marko", 0, { on: "1:8" });
}, 1);
