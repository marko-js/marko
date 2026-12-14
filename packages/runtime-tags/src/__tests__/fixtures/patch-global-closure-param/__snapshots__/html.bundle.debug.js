// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button> </button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& D l`)("D%l");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content; ;<p></p>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}& D l`)("D%l")};${((_w0) => `${_w0}<button> </button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_v = _updates_from($scope0_reason, 0), $ui__input_v = _unfilled_if($scope0_reason, 0), $wi__input_v = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $z__closures = new Set();
	const $global$1 = $global();
	let n = 0;
	const z = input.v + $global$1.flag;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: _content("__tests__/template.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_html(`<p${_attr("data-z", z + $global$1.mark, $scope1_id, "#p/0", (2 | $uf__input_v) << 1, 0)}></p>${_el_mark($scope1_id, "#p/0")}`);
		_fill_global_subscribe("__tests__/template.marko_1_z#0:8_$global_mark#0:9", $scope1_id, _client_guard((2 | $uf__input_v) << 1, 0));
		_client_guard((2 | $uf__input_v) << 1, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_z#0:8/subscribe");
		_subscribe(_unfilled_if((2 | $uf__input_v) << 1, 0) && $z__closures, _scope($scope1_id, { _: ($scope1_page && _unfilled_if() || $wi__input_v) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), _client_guard((2 | $uf__input_v) << 1, 0) && "__tests__/template.marko_1_z#0:8/subscribe");
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<button>${_text_mark($scope0_id, "#text/2", n)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_fill_global_subscribe("__tests__/template.marko_0_input_v#5_$global_flag#6", $scope0_id, _client_guard($scope0_reason, 0));
	_script($scope0_id, "__tests__/template.marko_0");
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_v) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_v", input.v, 1);
	_filled_guard((2 | $uf__input_v) << 1, 0) && _unfilled_if((2 | $uf__input_v) << 1, 0) && _patch_write($scope0_id, "PatchWrite:z", z, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_n#7/fill", n);
	_scope($scope0_id, {
		input_v: ($ui__input_v || _unfilled_if()) && input.v,
		n,
		z: ($ui__input_v || _unfilled_if()) && z,
		"ClosureScopes:z/9": ($scope0_page || $wi__input_v) && ($ui__input_v || _unfilled_if()) && $z__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_v: ["input.v"],
		n: "1:6",
		z: "2:8"
	});
}, 1);
