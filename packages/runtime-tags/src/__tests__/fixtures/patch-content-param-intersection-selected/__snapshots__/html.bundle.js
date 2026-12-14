// tags/pass-on.marko
const $template$1 = "<!><!><!>";
const $setup$2 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var pass_on_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_x = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, [input.x], 1, 0, 1, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c0", (($fg__input_content ? " d" : "") + ($fg__input_x ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_x && input.content,
		e: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_x && input.x
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1)), $fg__input_x && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.x, !_server_guard($scope0_reason, 2)));
});

// tags/owner.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$1 = [
	[],
	["b6"],
	["a>", $setup$2]
];
_shells({
	b3: "b3",
	b: [$setup$1, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`],
	b2: "b2;D ;<p> </p>"
});
var owner_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_a = _updates_from($scope0_reason, 5), $cg__input_a = _client_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4), $wg__input_show = _write_guard($scope0_reason, 4), $wi__input_x__OR__input_show__OR__input_a = _write_if($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 3), $ui__input_x = _unfilled_if($scope0_reason, 3), $cg__input_x = _client_guard($scope0_reason, 3), $ui__input_x__OR__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_x << 1 | $uf__input_x << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	pass_on_default({
		x: input.x,
		content: _content_resume("b3", (x) => {
			const $scope1_reason = _scope_reason(), $wi__x = _write_if($scope1_reason, 0);
			const $scope1_id = _scope_id(), $ui__input_show__OR__input_a = _unfilled_if($scope0_reason, 1);
			$ui__input_show__OR__input_a && _patch_write($scope1_id, "xc", x);
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_html(`<p>${_text_mark($scope2_id, "a", input.a + x, 1, (2 | $uf__input_a) << 1, 0)}</p>`);
					_unfilled_if($scope0_reason, 5) && ($cg__input_a || $cg__input_x || $cg__input_show) && _patch_subscribe($scope2_id, "b0");
					_patch_render($scope2_id, "b1", "^c" + (_filled_guard($scope0_reason, 5) ? " ^^f" : ""), (2 | $uf__input_a) << 1, 0);
					_subscribe(_unfilled_if($scope0_reason, 5) && $input_a__closures, _scope($scope2_id, { _: ($wi__input_x__OR__input_show__OR__input_a || $wi__x) && _scope_with_id($scope1_id) }), $cg__input_a && "b0");
					return 0;
				}
			}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["b2"], $scope0_reason, 4);
			$cg__input_show && _patch_render($scope1_id, "b4", "c");
			$cg__input_show && _patch_render($scope1_id, "b5");
			($wi__input_x__OR__input_show__OR__input_a || $wi__x) && _subscribe(_unfilled_if($scope0_reason, 4) && $input_show__closures, _scope($scope1_id, {
				c: ($ui__input_show__OR__input_a || _unfilled_if($scope0_reason, 5)) && x,
				_: _scope_with_id($scope0_id)
			}), $cg__input_show && "b5", $wg__input_show);
			$wg__input_show || ($wi__input_x__OR__input_show__OR__input_a || $wi__x) && _resume_branch($scope1_id);
		}, $scope0_id)
	});
	_patch_child_end();
	_script($scope0_id, "b6", 0);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 3) && ($ui__input_x || _unfilled_if($scope0_reason, 4)) && input.show,
		f: _write_if($scope0_reason, 0) && ($ui__input_x__OR__input_show || _unfilled_if($scope0_reason, 5)) && input.a,
		h: _write_if($scope0_reason, 5) && $input_a__closures,
		g: _write_if($scope0_reason, 4) && $input_show__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 4) && $ui__input_x && _patch_write($scope0_id, "xe", input.show, !_server_guard($scope0_reason, 4)) && $cg__input_x && _patch_subscribers($scope0_id, "b7", "e"), _filled_guard($scope0_reason, 5) && $ui__input_x__OR__input_show && _patch_write($scope0_id, "xf", input.a, !_server_guard($scope0_reason, 5)) && ($cg__input_x || $cg__input_show) && _patch_subscribers($scope0_id, "b8", "f"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}& b`)($walks)};${((_w0) => `<!>${_w0}<button>toggle</button>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_set_scope_reason(638 | (_updates_from($scope0_reason, 1) << 7 | _updates_from($scope0_reason, 0) << 11));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	owner_default({
		show,
		a: input.a,
		x: input.x
	});
	_patch_child_end();
	_html(`<button>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", show);
	_scope($scope0_id, {
		g: show,
		a: _existing_scope($childScope)
	});
}, 1);
