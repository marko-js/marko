// tags/one.marko
const $template$2 = "<i>one</i>";
const $walks$2 = "b";
const $setup$2 = [[]];
_shells({ "__tests__/tags/one.marko": "^__tests__/tags/one.marko,<i>one</i>" });
var one_default = _template("__tests__/tags/one.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<i>one</i>");
	const $return = input.a + "!";
	return $return;
});

// tags/two.marko
const $template$1 = "<b>two</b>";
const $walks$1 = "b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/two.marko": "^__tests__/tags/two.marko,<b>two</b>" });
var two_default = _template("__tests__/tags/two.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<b>two</b>");
	const $return = input.a + "?";
	return $return;
});

// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b D ;<!><!><button> </button>",
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6 >#childScope/0>__tests__/template.marko/subscribe/n#4;0&b1bD%c%;<!><!><p><!>:<!></p>"
});
_stateful_return("__tests__/template.marko/content#3");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_which__OR__input_a = _unfilled_if($scope0_reason, 2), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1), $ui__input_show__OR__input_which = _unfilled_if($scope0_reason, 0), $fg__input_which = _filled_guard($scope0_reason, 5), $fg__input_a = _filled_guard($scope0_reason, 6), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 1;
	const Thing = { content: _content("__tests__/template.marko/content#3", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), "__tests__/template.marko/subscribe/n#4", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1, $scope0_id);
			let a = Thing.content({});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/a#1");
			_patch_child_end($childScope, $scope0_id);
			const $inputwhichonetwo_scope = _peek_scope_id();
			let x = _dynamic_tag($scope1_id, "#text/2", _client_renders($scope0_reason, 2) ? 0 : input.which ? one_default : two_default, { a: input.a }, 9, 0, 0, 1, $scope0_reason, 2, 0, void 0, 0, 1);
			_var($scope1_id, "#scopeOffset/3", $inputwhichonetwo_scope, "__tests__/template.marko/var/x#2");
			_html(`<p>${_text_mark($scope1_id, "#text/4", a)}:${_text_mark($scope1_id, "#text/5", x, _write_guard($scope0_reason, 2) * 2, $scope0_reason, 2)}</p>`);
			_patch_render($scope1_id, "__tests__/template.marko/setup/input_which+input_a#9", ((_filled_guard($scope0_reason, 5) ? " ^input_which" : "") + (_filled_guard($scope0_reason, 6) ? " ^input_a" : "")).slice(1), $scope0_reason, 2);
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "7:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["__tests__/template.marko/shell#6"], $scope0_reason, 4);
	_html(`<button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_which && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_which#7", "input_which");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/template.marko/setup/input_a#8", "input_a");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#5", n);
	_scope($scope0_id, {
		input_which: _write_if($scope0_reason, 1) && ($ui__input_show__OR__input_a || $ui__input_which__OR__input_a) && input.which,
		input_a: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_which || $ui__input_which__OR__input_a) && input.a,
		n,
		"ClosureScopes:n/11": $n__closures
	}, "__tests__/template.marko", 0, {
		input_which: ["input.which"],
		input_a: ["input.a"],
		n: "3:6"
	}) || ($fg__input_which && $ui__input_show__OR__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_which", input.which, !_server_guard($scope0_reason, 5)), $fg__input_a && $ui__input_show__OR__input_which && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 6)));
}, 1);
