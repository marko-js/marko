// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell __tests__/template.marko_1_flip#3_one#4_two#5/setup __tests__/template.marko_1_flip#3_add1#8_add2#9/setup!__tests__/template.marko_1;D lD l ;<b> </b><i> </i><button>flip</button>"
});
function $add2(v) {
	return v + 2;
}
function $add(v) {
	return v + 1;
}
_resume("__tests__/template.marko_1/add2", $add2);
_resume("__tests__/template.marko_1/add", $add);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_start = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let flip = input.start;
			const one = "one";
			const two = "two";
			const pick = flip ? two : one;
			const add1 = $add;
			const add2 = $add2;
			const add = flip ? add2 : add1;
			_html(`<b>${_text_mark($scope1_id, "#text/0", pick)}</b><i>${_text_mark($scope1_id, "#text/1", add(10))}</i><button>flip</button>${_el_mark($scope1_id, "#button/2")}`);
			_script($scope1_id, "__tests__/template.marko_1");
			_patch_write($scope1_id, "PatchWrite:one", one, 1);
			_patch_write($scope1_id, "PatchWrite:two", two, 1);
			_patch_write($scope1_id, "PatchWrite:add1", add1, 1);
			_patch_write($scope1_id, "PatchWrite:add2", add2, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:4/setup");
			_filled_guard($scope0_reason, 1) && _patch_let($scope1_id, "__tests__/template.marko_1_flip#3/fill", flip);
			_scope($scope1_id, {
				one,
				two,
				add1,
				add2,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", {
				one: "3:10",
				two: "4:10",
				add1: "6:10",
				add2: "7:10"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_start && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:4/setup", "input_start");
	_scope($scope0_id, { input_start: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.start }, "__tests__/template.marko", 0, { input_start: ["input.start"] }) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 1));
}, 1);
