// tags/holder.marko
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
	b3: "b3 N=a=b=c!b0",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_attrs = _client_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 1), $wg__input_fail = _write_guard($scope0_reason, 1), $wi__input_fail = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_attrs__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b2", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_fail__closures, _scope($scope2_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "b2", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<script${_attr_nonce()}>window.fromCatch = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
			nonce: _patch_nonce(),
			...input.attrs
		}, "c", $scope1_id, "style", 2, $scope0_reason, 0)}>.y { color: blue }</style>${_el_mark($scope1_id, "c")}`);
		_script($scope1_id, "b0");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", $cg__input_attrs);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_attrs__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_attrs && "b1");
	}, 0, "b3", "b4");
	_scope($scope0_id, {
		d: input.attrs,
		f: _write_if($scope0_reason, 0) && $input_attrs__closures,
		g: $wi__input_fail && _unfilled_if($scope0_reason, 1) && $input_fail__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.attrs, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b5", "d");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		fail: input.fail,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
