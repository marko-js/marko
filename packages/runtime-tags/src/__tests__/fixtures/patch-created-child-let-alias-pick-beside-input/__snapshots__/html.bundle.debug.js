// tags/alias-box.marko
const $template$1 = "<!><!><button>flip</button>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/alias-box.marko_0"]];
_shells({
	"__tests__/tags/alias-box.marko": "__tests__/tags/alias-box.marko !__tests__/tags/alias-box.marko_0;b%b ;<!><!><button>flip</button>",
	"__tests__/tags/alias-box.marko_1*shell": "__tests__/tags/alias-box.marko_1*shell __tests__/tags/alias-box.marko_1_out#0:12/setup;D ;<b> </b>"
});
var alias_box_default = _template("__tests__/tags/alias-box.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_a = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const on = true;
	let obj = input.o;
	const m = obj.v ? obj.k : "x";
	const out = m + input.a;
	_if(() => {
		if (on) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", out)}</b>`);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/alias-box.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/tags/alias-box.marko_1*shell"], 0, 0);
	_html(`<button>flip</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/alias-box.marko_0");
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchWrite:m", m, 1);
	_patch_render($scope0_id, "__tests__/tags/alias-box.marko_0_input_a#5_m#10/setup", $fg__input_a && "input_a");
	_scope($scope0_id, {
		input_a: input.a,
		m: _write_if($scope0_reason, 1) && m
	}, "__tests__/tags/alias-box.marko", 0, {
		input_a: ["input.a"],
		m: "4:8"
	}) || $fg__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 1));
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
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $wi__input_show = _write_if($scope0_reason, 1), $fg__input_o = _filled_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 3) << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			alias_box_default({
				o: input.o,
				a: input.a
			});
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_o#0:4/setup");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:5/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	$fg__input_o && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_o#0:4/setup", "input_o");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko_1_input_a#0:5/setup", "input_a");
	_scope($scope0_id, {
		input_o: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.o,
		input_a: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.a
	}, "__tests__/template.marko", 0, {
		input_o: ["input.o"],
		input_a: ["input.a"]
	}) || ($fg__input_o && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_o", input.o, !_server_guard($scope0_reason, 2)), $fg__input_a && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)));
}, 1);
