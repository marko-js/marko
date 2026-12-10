// tags/toggle-panel/index.marko
const $template = "<div></div>";
const $setup$1 = [[]];
_shells({
	b: "b; ;<div></div>",
	b1: "b1;D ;<em> </em>"
});
var toggle_panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "b0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_show, 1, 0, 0, ["b1"], $scope0_reason, 0);
	_html(`</div>${_el_mark($scope0_id, "a", $wg__input_show)}`);
	$fg__input_title && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.title }) || $fg__input_title && $ui__input_show && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}& l`)(" b")};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(2 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	toggle_panel_default({
		show: true,
		title: input.title
	});
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", count);
	_scope($scope0_id, {
		f: count,
		a: _existing_scope($childScope)
	});
}, 1);
