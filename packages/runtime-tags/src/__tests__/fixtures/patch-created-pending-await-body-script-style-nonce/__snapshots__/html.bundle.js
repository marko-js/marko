// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b5: "b5 N=a=b=c!b0; b b bD ;<script>window.fromPending = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style><p> </p>",
	b6: [[[["Pa", "b5"]]], ";b%;<!><!><!>"],
	b: "b;b%;<!><!><!>",
	b4: [[[[
		"Ta",
		"b6",
		"",
		"b3"
	]]], ";b%;<!><!><!>"]
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_attrs = _client_guard($scope0_reason, 4), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show__OR__input_promise__OR__input_attrs = _write_if($scope0_reason, 1), $ui__input_promise = _unfilled_if($scope0_reason, 3), $ui__input_attrs = _unfilled_if($scope0_reason, 4), $wi__input_show = _write_if($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_attrs__closures;
	let $input_promise__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_attrs__closures ||= /* @__PURE__ */ new Set();
			$input_promise__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.promise, (value) => {
					const $scope3_id = _scope_id();
					_html(`<script${_attr_nonce()}>window.fromPending = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
						nonce: _patch_nonce(),
						...input.attrs
					}, "c", $scope3_id, "style", 2, $scope0_reason, 4)}>.y { color: blue }</style>${_el_mark($scope3_id, "c")}<p>${_text_mark($scope3_id, "d", value, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</p>`);
					_script($scope3_id, "b0");
					_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope3_id, "b1", $cg__input_attrs);
					_subscribe(_unfilled_if($scope0_reason, 4) && $input_attrs__closures, _scope($scope3_id, {}), $cg__input_attrs && "b1");
				}, 1, 0, 0, 1, $scope0_reason, 3);
				_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope2_id, "b2", 1);
				$wi__input_show__OR__input_promise__OR__input_attrs && _subscribe(_unfilled_if($scope0_reason, 3) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), _client_guard($scope0_reason, 3) && "b2", 0);
				$wi__input_show__OR__input_promise__OR__input_attrs && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "b3");
			$wi__input_show__OR__input_promise__OR__input_attrs && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["b4"], $scope0_reason, 2);
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || $ui__input_promise) && input.promise,
		f: $wi__input_show && ($ui__input_show || $ui__input_attrs) && input.attrs,
		h: _write_if($scope0_reason, 4) && ($ui__input_attrs || $ui__input_show) && $input_attrs__closures,
		g: _write_if($scope0_reason, 3) && ($ui__input_promise || $ui__input_show) && $input_promise__closures
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "b7", "e"), _filled_guard($scope0_reason, 4) && $ui__input_show && _patch_write($scope0_id, "xf", input.attrs, !_server_guard($scope0_reason, 4)) && $cg__input_show && _patch_subscribers($scope0_id, "b8", "f"));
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
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5 | _updates_from($scope0_reason, 3) << 7 | _updates_from($scope0_reason, 4) << 9);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		show: input.show,
		promise: input.promise,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
