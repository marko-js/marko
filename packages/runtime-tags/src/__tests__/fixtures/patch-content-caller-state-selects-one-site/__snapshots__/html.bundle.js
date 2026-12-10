// tags/text-area.marko
const $template = "<div><!><!></div>";
const $walks = "D%b%l";
const $setup$1 = [[]];
_shells({
	b: "b;D%b%;<div><!><!></div>",
	b2: "b2;D l%;<span> </span><!><!>",
	b3: "b3;b%;<!><!><!>"
});
var text_area_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 3), $wg__input_actions = _write_guard($scope0_reason, 4), $cg__input_actions = _client_guard($scope0_reason, 4), $ui__input_error__OR__input_open = _unfilled_if($scope0_reason, 1), $fg__input_actions = _filled_guard($scope0_reason, 4), $cg__input_error = _client_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "a", input.error, $wg__input_error, $scope0_reason, 3)}</span>`);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, $wg__input_actions, $scope0_reason, 4);
			$cg__input_error && _patch_render($scope1_id, "b0");
			$cg__input_actions && _patch_render($scope1_id, "b1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_error, 1, 0, 0, ["b2"], $scope0_reason, 3);
	_if(() => {
		if (input.open) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "a", input.actions, {}, 10, 0, 0, $wg__input_actions, $scope0_reason, 4);
			$cg__input_actions && _patch_render($scope2_id, "b4");
			_write_if($scope0_reason, 2) && _scope($scope2_id, { _: _write_if($scope0_reason, 4) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 5), 1, 0, 0, ["b3"], $scope0_reason, 5);
	_html("</div>");
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "b1", "f");
	$fg__input_actions && _client_guard($scope0_reason, 5) && _patch_render($scope0_id, "b4", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 1) && ($ui__input_error__OR__input_open || _unfilled_if($scope0_reason, 4)) && input.actions }) || $fg__input_actions && $ui__input_error__OR__input_open && _patch_write($scope0_id, "xf", input.actions, !_server_guard($scope0_reason, 4));
});

// template.marko
const $setup = [
	[],
	["a1"],
	["a>", $setup$1]
];
_shells({
	a0: "a0",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)($walks)};${((_w0) => `${_w0}<button class=toggle>toggle</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_open = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let error = void 0;
	_set_scope_reason(154 | ($uf__input_open << 5 | $uf__input_open << 11));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error,
		open: input.open,
		actions: attrTag({ content: _content_resume("a0", () => {
			_scope_reason();
			_scope_id();
			_html("<button>send</button>");
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", error);
	_scope($scope0_id, {
		f: error,
		a: _existing_scope($childScope)
	});
}, 1);
