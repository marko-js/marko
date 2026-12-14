// tags/wrap.marko
const $template$1 = "<!><!><!><!>";
const $walks$1 = "b%b%c";
const $setup$2 = [[]];
_shells({
	c: "c;b%b%;<!><!><!><!>",
	c1: "c1;D%;<section><!></section>",
	c2: "c2;D%;<article><!></article>"
});
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_body = _write_guard($scope0_reason, 4), $cg__input_body = _client_guard($scope0_reason, 4), $wi__input_body = _write_if($scope0_reason, 4), $ui__input_open__OR__input_other = _unfilled_if($scope0_reason, 1), $fg__input_body = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			_html("<section>");
			_dynamic_tag($scope1_id, "a", input.body, {}, 2, 0, 0, $wg__input_body, $scope0_reason, 4);
			_html("</section>");
			$cg__input_body && _patch_render($scope1_id, "c0");
			_write_if($scope0_reason, 0) && _scope($scope1_id, { _: $wi__input_body && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 3), 1, 0, 0, ["c1"], $scope0_reason, 3);
	_if(() => {
		if (input.other) {
			const $scope2_id = _scope_id();
			_html("<article>");
			_dynamic_tag($scope2_id, "a", input.body, {}, 10, 0, 0, $wg__input_body, $scope0_reason, 4);
			_html("</article>");
			$cg__input_body && _patch_render($scope2_id, "c3");
			_write_if($scope0_reason, 2) && _scope($scope2_id, { _: $wi__input_body && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["c2"], $scope0_reason, 5);
	$fg__input_body && _client_guard($scope0_reason, 3) && _patch_render($scope0_id, "c0", "f");
	$fg__input_body && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "c3", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && ($ui__input_open__OR__input_other || _unfilled_if($scope0_reason, 4)) && input.body }) || $fg__input_body && $ui__input_open__OR__input_other && _patch_write($scope0_id, "xf", input.body, !_server_guard($scope0_reason, 4));
});

// tags/text-area.marko
const $template = /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&b`)($walks$1);
const $setup$1 = [
	[],
	[],
	["b>", $setup$2]
];
_shells({
	b1: "b1;b%;<!><!><!>",
	b: [$setup$1, `;${((_w0) => `D l/${_w0}&b`)($walks$1)};${((_w0) => `<span> </span>${_w0}<!>`)($template$1)}`]
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_actions = _client_guard($scope0_reason, 4), $wg__input_actions = _write_guard($scope0_reason, 4), $wi__input_error__OR__input_x__OR__input_actions = _write_if($scope0_reason, 1), $uf__input_error = _updates_from($scope0_reason, 2), $uf__input_x = _updates_from($scope0_reason, 3), $ui__input_error__OR__input_x = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_actions__closures = /* @__PURE__ */ new Set();
	_html(`<span>${_text_mark($scope0_id, "a", input.error, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</span>`);
	_set_scope_reason($uf__input_error << 1 | _updates_from($scope0_reason, 0) << 3 | $uf__input_x << 5 | $uf__input_error << 7 | $uf__input_x << 11);
	const $childScope = _peek_scope_id($scope0_id, "b", 1);
	wrap_default({
		open: input.error,
		other: input.x,
		body: attrTag({ content: _content_resume("b1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "a", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 4);
			$cg__input_actions && _patch_render($scope1_id, "b0");
			$wi__input_error__OR__input_x__OR__input_actions && _subscribe(_unfilled_if($scope0_reason, 4) && $input_actions__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_actions && "b0", $wg__input_actions);
			$wg__input_actions || $wi__input_error__OR__input_x__OR__input_actions && _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_scope($scope0_id, {
		g: _write_if($scope0_reason, 0) && ($ui__input_error__OR__input_x || _unfilled_if($scope0_reason, 4)) && input.actions,
		h: _write_if($scope0_reason, 4) && $input_actions__closures,
		b: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 4) && $ui__input_error__OR__input_x && _patch_write($scope0_id, "xg", input.actions, !_server_guard($scope0_reason, 4)) && _client_guard($scope0_reason, 0) && _patch_subscribers($scope0_id, "b2", "g");
});

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({
	a1: "a1",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 1), $wg__input_title = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	let error = void 0;
	_set_scope_reason(62 | _updates_from($scope0_reason, 0) << 7);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		x: input.x,
		actions: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>send ${_text_mark($scope1_id, "a", input.title, $wg__input_title * 2, $scope0_reason, 1)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a0", $cg__input_title);
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_title && "a0", $wg__input_title);
			$wg__input_title || _resume_branch($scope1_id);
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", error);
	_scope($scope0_id, {
		f: input.title,
		g: error,
		h: _write_if($scope0_reason, 1) && $input_title__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a3", "f");
}, 1);
