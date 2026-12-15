// tags/wrapper.marko
const $template = "<!><!><!>";
function boom() {
	throw new Error("boom");
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b3"
]]];
_shells({
	b4: "b4;D ;<p> </p>",
	b3: "b3",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var wrapper_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fallback = _client_guard($scope0_reason, 0), $wg__input_fallback = _write_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 1), $cg__input_content = _client_guard($scope0_reason, 1), $cg__input_fail = _client_guard($scope0_reason, 2), $wg__input_fail = _write_guard($scope0_reason, 2), $wi__input_fail = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_fallback__closures = /* @__PURE__ */ new Set();
	const $input_content__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 2)}</p>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b2", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "b2", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.fallback, {}, 2, 0, 0, $wg__input_fallback, $scope0_reason, 0);
		_dynamic_tag($scope1_id, "b", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b0", $cg__input_fallback);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "b1", $cg__input_content);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_content__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_fallback__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_fallback && "b0", $wg__input_fallback || $wg__input_content), $cg__input_content && "b1", $wg__input_fallback || $wg__input_content);
		$wg__input_fallback || $wg__input_content || _resume_branch($scope1_id);
	}, 0, "b3", "b4");
	_scope($scope0_id, {
		d: input.fallback,
		e: input.content,
		g: _write_if($scope0_reason, 0) && $input_fallback__closures,
		h: _write_if($scope0_reason, 1) && $input_content__closures,
		i: $wi__input_fail && _unfilled_if($scope0_reason, 2) && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.fallback, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b5", "d"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "b6", "e"));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a2: "a2",
	a3: "a3",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrapper_default({
		fail: input.fail,
		fallback: attrTag({ content: _content_resume("a2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", $global$1.label, 1, 4, 0)}</em>`);
			_fill_global_subscribe("a0", $scope2_id);
			_scope($scope2_id, {});
		}, $scope0_id) }),
		content: _content_resume("a3", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "a", $global$1.label, 1, 4, 0)}</b>`);
			_fill_global_subscribe("a1", $scope1_id);
			_scope($scope1_id, {});
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
