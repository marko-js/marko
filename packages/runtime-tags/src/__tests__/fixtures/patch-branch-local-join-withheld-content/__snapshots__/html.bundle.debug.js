// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/child.marko/content#0": "__tests__/tags/child.marko/content#0;D ;<em> </em>",
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%;<!><!><!>",
	"__tests__/tags/child.marko/shell#2": "__tests__/tags/child.marko/shell#2;D l ;<p> </p><section></section>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_b = _client_guard($scope0_reason, 6), $wg__input_b = _write_guard($scope0_reason, 6), $ui__input_show = _unfilled_if($scope0_reason, 5), $wi__input_show = _write_if($scope0_reason, 5), $sg__input_b = _server_guard($scope0_reason, 6), $ui__input_show__OR__input_b = _unfilled_if($scope0_reason, 0), $fg__input_b2 = _filled_guard($scope0_reason, 6), $fg__input_a = _filled_guard($scope0_reason, 7), $cg__input_show = _client_guard($scope0_reason, 5), $fg__input_mode = _filled_guard($scope0_reason, 8);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id(), $ui__input_a__OR__input_mode = _unfilled_if($scope0_reason, 3), $ui__input_mode = _unfilled_if($scope0_reason, 8), $fg__input_b = _filled_guard($scope0_reason, 6);
			const $if_content__c__closures = new Set();
			const c = input.b + "!";
			$fg__input_b && $ui__input_a__OR__input_mode && _patch_write($scope1_id, "PatchMarkedWrite:c", c, !$sg__input_b) && _patch_subscribers($scope1_id, "__tests__/tags/child.marko/subscribers/c#8", "c");
			_html(`<p>${_text_mark($scope1_id, "#text/0", input.a + c, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
			const frag = { content: _content_resume("__tests__/tags/child.marko/content#0", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_html(`<em>${_text_mark($scope2_id, "#text/0", c, $wg__input_b, $scope0_reason, 6)}</em>`);
				_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope2_id, "__tests__/tags/child.marko/subscribe/c#1", $cg__input_b);
				_subscribe(_unfilled_if($scope0_reason, 6) && $if_content__c__closures, _scope($scope2_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope1_id) }, "__tests__/tags/child.marko", "4:4"), $cg__input_b && "__tests__/tags/child.marko/subscribe/c#1", $wg__input_b);
				$wg__input_b || _resume_branch($scope2_id);
			}, $scope1_id) };
			_html("<section>");
			_attr_content("#section/1", $scope1_id, input.mode ? frag.content : null, 0, 1, $scope0_reason, 8);
			_html(`</section>${_el_mark($scope1_id, "#section/1", _write_guard($scope0_reason, 8))}`);
			$ui__input_mode && _patch_write($scope1_id, "PatchWrite:frag_content", frag.content, 1);
			$cg__input_b && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_b#3");
			_patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_a+c#6", ((_filled_guard($scope0_reason, 7) ? " ^input_a" : "") + ($fg__input_b ? " c" : "")).slice(1), $scope0_reason, 1);
			_client_guard($scope0_reason, 8) && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_mode+frag_content#7");
			_scope($scope1_id, {
				c: _write_if($scope0_reason, 3) && ($ui__input_a__OR__input_mode || _unfilled_if($scope0_reason, 1) || _unfilled_if($scope0_reason, 6)) && c,
				frag_content: $ui__input_mode && frag.content,
				_: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id),
				"ClosureScopes:c/10": _write_if($scope0_reason, 6) && $if_content__c__closures
			}, "__tests__/tags/child.marko", "1:2", {
				c: "2:10",
				frag_content: ["frag.content", "4:11"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["__tests__/tags/child.marko/shell#2"], $scope0_reason, 5);
	$fg__input_b2 && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_b#3", "input_b");
	$fg__input_a && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_a#4", "input_a");
	$fg__input_mode && $cg__input_show && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_mode#5", "input_mode");
	_scope($scope0_id, {
		input_b: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 6)) && input.b,
		input_a: _write_if($scope0_reason, 0) && ($ui__input_show__OR__input_b || _unfilled_if($scope0_reason, 1)) && input.a,
		input_mode: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 8)) && input.mode
	}, "__tests__/tags/child.marko", 0, {
		input_b: ["input.b"],
		input_a: ["input.a"],
		input_mode: ["input.mode"]
	}) || ($fg__input_b2 && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_b", input.b, !$sg__input_b), $fg__input_a && $ui__input_show__OR__input_b && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !_server_guard($scope0_reason, 7)), $fg__input_mode && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_mode", input.mode, !_server_guard($scope0_reason, 8)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=m>m</button>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)("b%c", "b%c");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1],
	["#childScope/1>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b/${_w0}&/${_w1}& b b`)("b%c", "b%c")};${((_w0, _w1) => `<!>${_w0}${_w1}<button class=n>+</button><button class=m>m</button>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_x__OR__input_show = _updates_from($scope0_reason, 0), $uf__input_show = _updates_from($scope0_reason, 3), $uf__input_x = _updates_from($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 0;
	let m = false;
	_set_scope_reason(165624 | ($uf__input_x__OR__input_show << 1 | $uf__input_show << 11 | $uf__input_x << 13));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	child_default({
		a: n,
		b: input.x,
		show: input.show,
		mode: m
	});
	_patch_child_end();
	_set_scope_reason(133088 | ($uf__input_x__OR__input_show << 1 | _updates_from($scope0_reason, 1) << 3 | $uf__input_show << 11 | $uf__input_x << 13 | _updates_from($scope0_reason, 4) << 15));
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	child_default({
		a: input.y,
		b: input.x,
		show: input.show,
		mode: m
	});
	_patch_child_end();
	_html(`<button class=n>+</button>${_el_mark($scope0_id, "#button/2")}<button class=m>m</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_patch_let($scope0_id, "__tests__/template.marko/fill/m#2", m);
	_scope($scope0_id, {
		n,
		m,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		n: "1:6",
		m: "2:6"
	});
}, 1);
