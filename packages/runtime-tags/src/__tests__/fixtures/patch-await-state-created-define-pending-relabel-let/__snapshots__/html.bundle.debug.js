// template.marko
const $Body_content__walks = "b%c";
const $Body_content__template = "<!><!><!>";
const $template = "<button class=open>pend</button><button class=settle>settle</button><!><!>";
const $walks = " b b%c";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content !__tests__/template.marko_3; D%c%;<button class=inc><!>:<!></button>",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0; b b%;<button class=open>pend</button><button class=settle>settle</button><!><!>",
	"__tests__/template.marko_1*shell": [[[[">#childScope/0>PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"], ">#childScope/0>__tests__/template.marko_2_p#0:8/subscribe"]], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Body_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Body_content__template)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_show = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $p__closures = new Set();
	let p = input.promise;
	let resolve = void 0;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "#button/0")}<button${_attr("disabled", !resolve)} class=settle>settle</button>${_el_mark($scope0_id, "#button/1")}`);
	const Body = { content: _content("__tests__/template.marko_2*content", ({ label }) => {
		const $scope2_id = _scope_id();
		const $Body_content__label__closures = new Set();
		const $scope2_reason = _scope_reason(), $cg__label = _client_guard($scope2_reason, 0);
		_await($scope2_id, "#text/0", p, (x) => {
			const $scope3_id = _scope_id();
			let q = label;
			_html(`<button class=inc>${_text_mark($scope3_id, "#text/1", q)}:${_text_mark($scope3_id, "#text/2", x, 2)}</button>${_el_mark($scope3_id, "#button/0")}`);
			_script($scope3_id, "__tests__/template.marko_3");
			$cg__label && _patch_render($scope3_id, "__tests__/template.marko_3_label#2:3/subscribe");
			_filled_guard($scope2_reason, 0) && _patch_let($scope3_id, "__tests__/template.marko_3_q#5/fill", q);
			_subscribe(_unfilled_if($scope2_reason, 0) && $Body_content__label__closures, _scope($scope3_id, { q }, "__tests__/template.marko", "6:4", { q: "7:10" }), $cg__label && "__tests__/template.marko_3_label#2:3/subscribe");
		}, 1, 1);
		_subscribe($p__closures, _scope($scope2_id, {
			_: _scope_with_id($scope0_id),
			"ClosureScopes:label/12": _write_if($scope2_reason, 0) && (_unfilled_if($scope2_reason, 0) || _unfilled_if($scope0_reason, 2)) && $Body_content__label__closures
		}, "__tests__/template.marko", "5:2"), "__tests__/template.marko_2_p#0:8/subscribe", 0);
		_resume_branch($scope2_id);
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0, 0, $scope0_id);
			Body.content({ label: input.label });
			_patch_child_end($childScope, $scope0_id);
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "__tests__/template.marko_1_input_label#0:7/setup");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/template.marko", "11:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 2);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_label && _client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko_1_input_label#0:7/setup", "input_label");
	_filled_guard($scope0_reason, 1) && _patch_let($scope0_id, "__tests__/template.marko_0_p#8/fill", p);
	_patch_let($scope0_id, "__tests__/template.marko_0_resolve#9/fill", resolve);
	_scope($scope0_id, {
		input_label: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.label,
		p: $wi__input_show && p,
		resolve,
		"ClosureScopes:p/11": $p__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		p: "1:6",
		resolve: "2:6"
	}) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3));
}, 1);
