// lazy.marko
const $template = "<div> </div>";
const $setup$1 = [[]];
_shells({ a: "a;D ;<div> </div>" });
var lazy_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_match__OR__input_text = _unfilled_if($scope0_reason, 0), $uf__input_match = _updates_from($scope0_reason, 1), $fg__input_text = _filled_guard($scope0_reason, 2), $uf__input_match__OR__input_text = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_filled_guard($scope0_reason, 1) && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "xd", input.match, !_server_guard($scope0_reason, 1));
	const highlight = _bind_resume(function(text) {
		return text.replace(input.match, (m) => `<b class=${$global$1.user.theme}>${m}</b>`);
	}, "a0", $scope0_id);
	_html(`<div>${_html_mark($scope0_id, "a", highlight(input.text), 1, (2 | $uf__input_match__OR__input_text) << 1, 0)}</div>`);
	_fill_global_subscribe("a1", $scope0_id, _client_guard($scope0_reason, 1));
	_patch_render($scope0_id, "a2", (($fg__input_text ? " f" : "") + (_filled_guard((2 | $uf__input_match) << 1, 0) ? " g" : "")).slice(1), (2 | $uf__input_match__OR__input_text) << 1, 0);
	_scope($scope0_id, {
		d: ($ui__input_match__OR__input_text || _unfilled_if()) && input.match,
		f: ($ui__input_match__OR__input_text || _unfilled_if()) && input.text,
		g: _write_if($scope0_reason, 2) && $ui__input_match__OR__input_text && highlight
	}) || ($fg__input_text && ($ui__input_match__OR__input_text || _unfilled_if()) && _patch_write($scope0_id, "xf", input.text, !_server_guard($scope0_reason, 2)), _filled_guard((2 | $uf__input_match) << 1, 0) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xg", highlight, !_server_guard((2 | $uf__input_match) << 1, 0)));
});

// template.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "a", flush, "_a", [{
	type: "on-click",
	selector: "body"
}]);
const $setup = [[[
	"Tb",
	"b6",
	"",
	"b2"
]], ["b3"]];
_shells({
	b5: [[
		["b0"],
		[],
		["b>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("D l")};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	b6: [[[["Pa", "b5"]]], ";b%;<!><!><!>"],
	b: [$setup, "; b%;<button>edit</button><!><!>"]
});
var template_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $text__closures = /* @__PURE__ */ new Set();
	const $input_pending__closures = /* @__PURE__ */ new Set();
	let text = "axbx";
	_html(`<button>edit</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.pending, () => {
			const $scope2_id = _scope_id();
			_set_scope_reason(34);
			const $childScope = _peek_scope_id($scope2_id, "b", 0);
			$Lazy_withLoadAssets({
				text,
				match: /x/g
			});
			_patch_child_end();
			_subscribe($text__closures, _scope($scope2_id, { b: _existing_scope($childScope) }), "b0", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", 1);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_pending__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "b1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("waiting");
	}, void 0, "b2");
	_script($scope0_id, "b3");
	_patch_let($scope0_id, "b4", text);
	_scope($scope0_id, {
		h: $text__closures,
		g: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_pending__closures
	});
}, 1);
