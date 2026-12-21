// tags/one.marko
const $template$3 = "<i>one</i>";
const $walks$3 = "b";
const $setup$3 = [[]];
_shells({ "__tests__/tags/one.marko": "^__tests__/tags/one.marko,<i>one</i>" });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i>one</i>");
	const $return = input.a + "!";
	return $return;
});

// tags/two.marko
const $template$2 = "<b>two</b>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/two.marko": "^__tests__/tags/two.marko,<b>two</b>" });
var two_default = _template("__tests__/tags/two.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<b>two</b>");
	const $return = input.a + "?";
	return $return;
});

// tags/thing.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/thing.marko": "^__tests__/tags/thing.marko," });
var thing_default = _template("__tests__/tags/thing.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = input.k;
	return $return;
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/2>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b10${_w0}&bD l`)("")};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<span> </span>`)("")}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_a2 = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_which = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 5), $fg__input_a = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_which__OR__input_a = _unfilled_if($scope0_reason, 2);
			const $inputwhichonetwo_scope = _peek_scope_id();
			let x = _dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.which ? one_default : two_default, { a: input.a }, 1, 0, 0, 1, $scope0_reason, 2, 0, void 0, 0, 1);
			_var($scope1_id, "#scopeOffset/1", $inputwhichonetwo_scope, "__tests__/template.marko/var/x#0");
			const $childScope = _peek_scope_id($scope1_id, "#childScope/2", 1, $ui__input_which__OR__input_a && 1);
			let value = thing_default({ k: x });
			$ui__input_which__OR__input_a && _var($scope1_id, "#scopeOffset/3", $childScope, "__tests__/template.marko/var/value#1");
			_patch_child_end();
			_html(`<span>${_text_mark($scope1_id, "#text/4", value, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
			_patch_render($scope1_id, "__tests__/template.marko/setup/input_which+input_a#5", ((_filled_guard($scope0_reason, 5) ? " ^input_which" : "") + (_filled_guard($scope0_reason, 6) ? " ^input_a" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id),
				"#childScope/2": _existing_scope($childScope)
			}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 4);
	$fg__input_which && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_which#3", "input_which");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#4", "input_a");
	_scope($scope0_id, {
		input_which: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_a || $ui__input_which__OR__input_a2) && input.which,
		input_a: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_which || $ui__input_which__OR__input_a2) && input.a
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_a: ["input.a"]
	}) || ($fg__input_which && $ui__input_show__OR__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 5)), $fg__input_a && $ui__input_show__OR__input_which && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 6)));
}, 1);
