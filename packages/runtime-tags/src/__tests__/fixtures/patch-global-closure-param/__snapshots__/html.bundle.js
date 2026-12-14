// tags/wrap.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a4"],
	["a>", $setup$1]
];
_shells({
	a2: "a2; ;<p></p>",
	a: [$setup, `;${((_w0) => `/${_w0}& D l`)("D%l")};${((_w0) => `${_w0}<button> </button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_v = _updates_from($scope0_reason, 0), $ui__input_v = _unfilled_if($scope0_reason, 0), $wi__input_v = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $z__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	let n = 0;
	const z = input.v + $global$1.flag;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: _content("a2", () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_html(`<p${_attr("data-z", z + $global$1.mark, $scope1_id, "a", (2 | $uf__input_v) << 1, 0)}></p>${_el_mark($scope1_id, "a")}`);
		_fill_global_subscribe("a0", $scope1_id, _client_guard((2 | $uf__input_v) << 1, 0));
		_client_guard((2 | $uf__input_v) << 1, 0) && _patch_render($scope1_id, "a1");
		_subscribe(_unfilled_if((2 | $uf__input_v) << 1, 0) && $z__closures, _scope($scope1_id, { _: ($scope1_page && _unfilled_if() || $wi__input_v) && _scope_with_id($scope0_id) }), _client_guard((2 | $uf__input_v) << 1, 0) && "a1");
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "c", n)}</button>${_el_mark($scope0_id, "b")}`);
	_fill_global_subscribe("a3", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "a4");
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_v) << 1, 0) && _patch_write($scope0_id, "wf", input.v, 1);
	_filled_guard((2 | $uf__input_v) << 1, 0) && _unfilled_if((2 | $uf__input_v) << 1, 0) && _patch_write($scope0_id, "wi", z, 1);
	_patch_let($scope0_id, "a5", n);
	_scope($scope0_id, {
		f: ($ui__input_v || _unfilled_if()) && input.v,
		h: n,
		i: ($ui__input_v || _unfilled_if()) && z,
		j: ($scope0_page || $wi__input_v) && ($ui__input_v || _unfilled_if()) && $z__closures,
		a: _existing_scope($childScope)
	});
}, 1);
