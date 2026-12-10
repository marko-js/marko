// tags/pick-box.marko
const $template$1 = "<!><!><button>flip</button>";
const $walks$1 = "b%b b";
const $setup$1 = [["__tests__/tags/pick-box.marko_0_flip#6_one#7_two#8/setup"], ["__tests__/tags/pick-box.marko_0"]];
_shells({
	"__tests__/tags/pick-box.marko": "__tests__/tags/pick-box.marko __tests__/tags/pick-box.marko_0_flip#6_one#7_two#8/setup!__tests__/tags/pick-box.marko_0;b%b ;<!><!><button>flip</button>",
	"__tests__/tags/pick-box.marko_1*shell": "__tests__/tags/pick-box.marko_1*shell __tests__/tags/pick-box.marko_1_pick#0:10/setup;D ;<b> </b>"
});
var pick_box_default = _template("__tests__/tags/pick-box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const on = true;
	let flip = input.start;
	const one = "one";
	const two = "two";
	const pick = flip ? two : one;
	_if(() => {
		if (on) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", pick)}</b>`);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/pick-box.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/tags/pick-box.marko_1*shell"], 0, 0);
	_html(`<button>flip</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/pick-box.marko_0");
	_patch_write($scope0_id, "PatchWrite:one", one, 1);
	_patch_write($scope0_id, "PatchWrite:two", two, 1);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/pick-box.marko_0_flip#6/fill", flip);
	_scope($scope0_id, {
		one,
		two
	}, "__tests__/tags/pick-box.marko", 0, {
		one: "3:8",
		two: "4:8"
	});
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_start = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			pick_box_default({ start: input.start });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_start#0:4/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_start && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_start#0:4/setup", "input_start");
	_scope($scope0_id, { input_start: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.start }, "__tests__/template.marko", 0, { input_start: ["input.start"] }) || $fg__input_start && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 1));
}, 1);
