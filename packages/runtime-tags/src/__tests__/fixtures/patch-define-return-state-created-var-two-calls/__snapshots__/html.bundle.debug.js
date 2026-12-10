// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b D ;<!><!><button> </button>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell >#childScope/0>__tests__/template.marko_2_n#0:7/subscribe;0&b%bD ;<!><!><span class=out> </span>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell >>#childScope/0>__tests__/template.marko_2_n#0:7/subscribe >>#childScope/2>__tests__/template.marko_2_n#0:7/subscribe __tests__/template.marko_3_x#1:4/setup;0&0&D%c%c%;<span class=in><!>:<!>:<!></span>"
});
_stateful_return("__tests__/template.marko_2*content");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_a = _unfilled_if($scope0_reason, 1), $fg__input_b = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 1;
	const Thing = { content: _content("__tests__/template.marko_2*content", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		const $return = n;
		_subscribe($n__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko_2_n#0:7/subscribe", 0);
		_resume_branch($scope2_id);
		return $return;
	}, $scope0_id) };
	_if(() => {
		if (input.a) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 1, $scope0_id);
			let x = Thing.content({});
			_var($scope1_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_1_x#4/var");
			_patch_child_end($childScope, $scope0_id);
			_if(() => {
				if (input.b) {
					const $scope3_id = _scope_id();
					const $childScope2 = _peek_scope_id($scope3_id, "#childScope/0", 1, 1, $scope0_id);
					let y = Thing.content({});
					_var($scope3_id, "#scopeOffset/1", $childScope2, "__tests__/template.marko_3_y#7/var");
					_patch_child_end($childScope2, $scope0_id);
					const $childScope3 = _peek_scope_id($scope3_id, "#childScope/2", 2, 1, $scope0_id);
					let z = Thing.content({});
					_var($scope3_id, "#scopeOffset/3", $childScope3, "__tests__/template.marko_3_z#8/var");
					_patch_child_end($childScope3, $scope0_id);
					_html(`<span class=in>${_text_mark($scope3_id, "#text/4", x)}:${_text_mark($scope3_id, "#text/5", y, 2)}:${_text_mark($scope3_id, "#text/6", z, 2)}</span>`);
					_scope($scope3_id, {
						_: _scope_with_id($scope1_id),
						"#childScope/0": _existing_scope($childScope2),
						"#childScope/2": _existing_scope($childScope3)
					}, "__tests__/template.marko", "7:4");
					return 0;
				}
			}, $scope1_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_3*shell"], $scope0_reason, 2);
			_html(`<span class=out>${_text_mark($scope1_id, "#text/3", x)}</span>`);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko_1_input_b#0:6/setup");
			_scope($scope1_id, {
				x: _write_if($scope0_reason, 2) && x,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "5:2", { x: "6:10" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_html(`<button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_b && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_b#0:6/setup", "input_b");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		input_b: _write_if($scope0_reason, 1) && ($ui__input_a || _unfilled_if($scope0_reason, 2)) && input.b,
		n,
		"ClosureScopes:n/9": $n__closures
	}, "__tests__/template.marko", 0, {
		input_b: ["input.b"],
		n: "1:6"
	}) || $fg__input_b && $ui__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 2));
}, 1);
