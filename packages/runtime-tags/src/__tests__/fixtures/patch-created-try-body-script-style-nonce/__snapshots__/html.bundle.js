// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b2: "b2",
	b3: "b3 N=a=b=c!b0; b b ;<script>window.fromTry = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>",
	b: "b;b%;<!><!><!>",
	b4: [[[[
		"Ta",
		"b3",
		"b2"
	]]], ";b%;<!><!><!>"]
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_attrs = _client_guard($scope0_reason, 2), $wi__input_show__OR__input_attrs = _write_if($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 1), $ui__input_attrs = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_attrs__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_attrs__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<script${_attr_nonce()}>window.fromTry = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
					nonce: _patch_nonce(),
					...input.attrs
				}, "c", $scope2_id, "style", 2, $scope0_reason, 2)}>.y { color: blue }</style>${_el_mark($scope2_id, "c")}`);
				_script($scope2_id, "b0");
				_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "b1", $cg__input_attrs);
				_subscribe(_unfilled_if($scope0_reason, 2) && $input_attrs__closures, _scope($scope2_id, { _: $wi__input_show__OR__input_attrs && _scope_with_id($scope1_id) }), $cg__input_attrs && "b1");
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("failed");
			}, 0, "b2", "b3");
			$wi__input_show__OR__input_attrs && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b4"], $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_show || $ui__input_attrs) && input.attrs,
		f: _write_if($scope0_reason, 2) && ($ui__input_attrs || $ui__input_show) && $input_attrs__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_show && _patch_write($scope0_id, "xe", input.attrs, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "b5", "e");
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
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		show: input.show,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
