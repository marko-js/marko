// tags/child.marko
const $template = "<script>window.fromChild = (window.fromChild || 0) + 1<\/script><style>.c { color: red }</style><p class=\"c x\"> </p><!><!>";
const $walks = " b bD l%c";
const $setup = [["N=a=b"]];
_shells({
	b: "b N=a=b; b bD l%;<script>window.fromChild = (window.fromChild || 0) + 1<\/script><style>.c { color: red }</style><p class=\"c x\"> </p><!><!>",
	b0: "b0,<body><p>document</p></body>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<script${_attr_nonce()}>window.fromChild = (window.fromChild || 0) + 1<\/script><style${_attr_nonce()}>.c { color: red }</style><p class="c x">${_text_mark($scope0_id, "c", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
	_if(() => {
		if (input.doc) {
			const $scope1_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 1) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "d", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b0"], $scope0_reason, 1);
	_scope($scope0_id, {});
}, 1);

// template.marko
_shells({
	a: "a;D l%;<h1> </h1><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	$fg__input_label && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 0)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0));
}, 1);
