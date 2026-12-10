// tags/styled.marko
const $template$1 = "<script>window.fromChild = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>";
const $walks = " b b b";
const $setup$2 = [["N=a=b=c"], ["c0"]];
_shells({ c: "c N=a=b=c!c0; b b ;<script>window.fromChild = 1<\/script><style>.x { color: red }</style><style>.y { color: blue }</style>" });
var styled_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<script${_attr_nonce()}>window.fromChild = 1<\/script><style${_attr_nonce()}>.x { color: red }</style><style${_attrs({
		nonce: _patch_nonce(),
		...input.attrs
	}, "c", $scope0_id, "style", 2, $scope0_reason, 0)}>.y { color: blue }</style>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "c0");
	_scope($scope0_id, {});
});

// tags/holder.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template$1}`]
});
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_attrs = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			styled_default({ attrs: input.attrs });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["b1"], $scope0_reason, 0);
	$fg__input_attrs && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.attrs }) || $fg__input_attrs && $ui__input_show && _patch_write($scope0_id, "xe", input.attrs, !_server_guard($scope0_reason, 1));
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
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	holder_default({
		show: input.show,
		attrs: input.attrs
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
