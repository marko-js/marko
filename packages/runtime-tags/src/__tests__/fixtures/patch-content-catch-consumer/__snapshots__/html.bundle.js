// tags/wrapper.marko
const $template$1 = "<!><!><!>";
function boom$1() {
	throw new Error("SHOWN_message");
}
const $setup$2 = [[[
	"Ta",
	"c4",
	"c0"
]]];
_shells({
	c4: "c4;D ;<p> </p>",
	c0: "c0",
	c: [$setup$2, ";b%;<!><!><!>"]
});
var wrapper_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fallback = _client_guard($scope0_reason, 0), $wg__input_fallback = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_fallback__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom$1() : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "c2", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "c2", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "a", input.fallback, {}, 2, 0, 0, $wg__input_fallback, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "c1", $cg__input_fallback);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fallback__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_fallback && "c1", $wg__input_fallback);
		$wg__input_fallback || _resume_branch($scope1_id);
	}, 0, "c0", "c4");
	_scope($scope0_id, {
		d: input.fallback,
		f: _write_if($scope0_reason, 0) && $input_fallback__closures,
		g: $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.fallback, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "c3", "d");
});

// tags/error-wrapper.marko
const $template = "<!><!><!>";
function boom() {
	throw new Error("SHOWN_message");
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b0"
]]];
_shells({
	b4: "b4;D ;<p> </p>",
	b0: "b0",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var error_wrapper_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fallback = _client_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_fallback__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b2", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "b2", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<b>${_text_mark($scope1_id, "a", err.message, 1, 4, 0)}</b>`);
		_dynamic_tag($scope1_id, "b", input.fallback, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", $cg__input_fallback);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fallback__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_fallback && "b1");
	}, 0, "b0", "b4");
	_scope($scope0_id, {
		d: input.fallback,
		f: _write_if($scope0_reason, 0) && $input_fallback__closures,
		g: $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.fallback, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b3", "d");
});

// template.marko
const $setup = [
	[],
	["a0"],
	["c>", $setup$2],
	["d>", $setup$1]
];
_shells({
	a4: "a4 a6",
	a1: "a1 a3",
	a: [$setup, `;${((_w0, _w1) => ` D l/${_w0}&/${_w1}&b`)("b%c", "b%c")};${((_w0, _w1) => `<button> </button>${_w0}${_w1}<!>`)($template$1, $template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $uf__input_fail = _updates_from($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason($uf__input_fail << 3);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	wrapper_default({
		fail: input.fail,
		fallback: attrTag({ content: _content_resume("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 1)} ${_text_mark($scope1_id, "b", count, 2)}</em>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a2", $cg__input_label);
			_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "a2"), "a3");
		}, $scope0_id) })
	});
	_patch_child_end();
	_set_scope_reason($uf__input_fail << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	error_wrapper_default({
		fail: input.fail,
		fallback: attrTag({ content: _content_resume("a4", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 1)} ${_text_mark($scope2_id, "b", count, 2)}</i>`);
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "a5", $cg__input_label);
			_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
				_: _scope_with_id($scope0_id),
				Cj: $wi__input_label && 1,
				Ck: 1
			}), $cg__input_label && "a5"), "a6");
		}, $scope0_id) })
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a7", count);
	_scope($scope0_id, {
		h: input.label,
		i: count,
		j: $wi__input_label && $input_label__closures,
		k: $count__closures,
		c: _existing_scope($childScope),
		d: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a8", "h");
}, 1);
