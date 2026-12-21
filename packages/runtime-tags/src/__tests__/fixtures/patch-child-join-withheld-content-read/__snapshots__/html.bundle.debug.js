// tags/child.marko
const $template$1 = "<section></section><!><!>";
const $walks$1 = " b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko/content#0": "__tests__/tags/child.marko/content#0;D ;<i> </i>",
	"__tests__/tags/child.marko": "__tests__/tags/child.marko; b%;<section></section><!><!>",
	"__tests__/tags/child.marko/shell#4": "__tests__/tags/child.marko/shell#4;D ;<p> </p>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 3), $wg__input_a = _write_guard($scope0_reason, 3), $ui__input_a__OR__input_b = _unfilled_if($scope0_reason, 1), $ui__input_mode__OR__input_b = _unfilled_if($scope0_reason, 2), $ui__input_a = _unfilled_if($scope0_reason, 3), $ui__input_mode = _unfilled_if($scope0_reason, 4), $fg__input_a = _filled_guard($scope0_reason, 3), $wi__input_a = _write_if($scope0_reason, 3);
	const $scope0_id = _scope_id();
	const $input_a__closures = new Set();
	const frag = { content: _content_resume("__tests__/tags/child.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<i>${_text_mark($scope1_id, "#text/0", input.a, $wg__input_a, $scope0_reason, 3)}</i>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/tags/child.marko/subscribe/input_a#1", $cg__input_a);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_a__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "1:2"), $cg__input_a && "__tests__/tags/child.marko/subscribe/input_a#1", $wg__input_a);
		$wg__input_a || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/0", $scope0_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 4);
	_html(`</section>${_el_mark($scope0_id, "#section/0", _write_guard($scope0_reason, 4))}`);
	_if(() => {
		if (input.b) {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "#text/0", input.a + input.b, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			_patch_render($scope2_id, "__tests__/tags/child.marko/setup/input_a+input_b#7", ((_filled_guard($scope0_reason, 3) ? " ^input_a" : "") + (_filled_guard($scope0_reason, 5) ? " ^input_b" : "")).slice(1), $scope0_reason, 1);
			_scope($scope2_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/tags/child.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/tags/child.marko/shell#4"], $scope0_reason, 5);
	$ui__input_mode && _patch_write($scope0_id, "PatchWrite:frag_content", frag.content, 1);
	$fg__input_a && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_a#5", "input_a");
	_client_guard($scope0_reason, 4) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_mode+frag_content#2");
	_scope($scope0_id, {
		input_a: _write_if($scope0_reason, 2) && ($ui__input_mode__OR__input_b || $ui__input_a__OR__input_b || $ui__input_a) && input.a,
		input_b: $wi__input_a && $ui__input_a__OR__input_b && input.b,
		frag_content: $ui__input_mode && frag.content,
		"ClosureScopes:input_a/10": $wi__input_a && $input_a__closures
	}, "__tests__/tags/child.marko", 0, {
		input_a: ["input.a"],
		input_b: ["input.b"],
		frag_content: ["frag.content", "1:9"]
	}) || ($fg__input_a && $ui__input_mode__OR__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/tags/child.marko/subscribers/input_a#3", "input_a"), _filled_guard($scope0_reason, 5) && $ui__input_a && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<button class=m>m</button><button class=n>n</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}& b b`)($walks$1, $walks$1);
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}& b b`)($walks$1, $walks$1)};${((_w0, _w1) => `${_w0}${_w1}<button class=m>m</button><button class=n>n</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let m = true;
	let n = "";
	_set_scope_reason(614 | (_updates_from($scope0_reason, 0) << 3 | $uf__input_x << 7 | _updates_from($scope0_reason, 2) << 11));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		a: input.x,
		b: input.y,
		mode: m
	});
	_patch_child_end();
	_set_scope_reason(2622 | $uf__input_x << 7);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	child_default({
		a: input.x,
		b: n,
		mode: m
	});
	_patch_child_end();
	_html(`<button class=m>m</button>${_el_mark($scope0_id, "#button/2")}<button class=n>n</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/m#1", m);
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#2", n);
	_scope($scope0_id, {
		m,
		n,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		m: "1:6",
		n: "2:6"
	});
}, 1);
