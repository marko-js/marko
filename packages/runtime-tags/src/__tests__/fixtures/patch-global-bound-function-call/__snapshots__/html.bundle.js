// tags/holder.marko
const $template$1 = "<button>read</button>";
const $setup$2 = [[], ["b0"]];
_shells({ b: "b !b0; ;<button>read</button>" });
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>read</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input.options }) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.options, !_server_guard($scope0_reason, 0));
});

// tags/shown.marko
const $template = "<b> </b>";
const $setup$1 = [[]];
_shells({ c: "c;D ;<b> </b>" });
var shown_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_theme = _write_guard($scope0_reason, 0), $fg__input_theme = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const theme = input.theme;
	_html(`<b>${_text_mark($scope0_id, "a", theme(), $wg__input_theme, $scope0_reason, 0)}</b>`);
	_script($scope0_id, "c0", $wg__input_theme, $fg__input_theme);
	_scope($scope0_id, { e: theme }) || $fg__input_theme && _patch_write($scope0_id, "xe", theme, !_server_guard($scope0_reason, 0));
});

// template.marko
const $setup = [[[
	"Tb",
	"a3",
	"",
	"a6"
]]];
_shells({
	a2: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template}`],
	a3: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a1: [[
		[],
		[],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$1}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_pending = _write_if($scope0_reason, 2), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_pending__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	const theme = _resume_scoped(function() {
		return $global$1.theme;
	}, "a0", $scope0_id);
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			holder_default({ options: { theme } });
			_patch_child_end();
			_scope($scope2_id, {
				_: $scope0_page && _unfilled_if() && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.pending, () => {
			const $scope3_id = _scope_id();
			const $childScope2 = _peek_scope_id($scope3_id, "a", 1);
			shown_default({ theme });
			_patch_child_end();
			_unfilled_if() && _patch_subscribe($scope3_id, "a4", 0, 1);
			_scope($scope3_id, { a: _existing_scope($childScope2) });
		}, 1, 0, 1, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a5", 1);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_pending__closures, _scope($scope1_id, { _: ($scope0_page && _unfilled_if() || $wi__input_pending) && _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 2) && "a5", 0);
		($scope0_page || $wi__input_pending) && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("waiting");
	}, void 0, "a6");
	_fill_global_subscribe("a7", $scope0_id);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a8", "g");
	_scope($scope0_id, {
		g: $ui__input_show && theme,
		h: $wi__input_pending && _unfilled_if($scope0_reason, 2) && $input_pending__closures
	}) || $ui__input_show && _patch_write($scope0_id, "xg", theme);
}, 1);
