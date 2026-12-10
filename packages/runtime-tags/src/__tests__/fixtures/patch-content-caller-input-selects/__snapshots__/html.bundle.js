// tags/text-area.marko
const $template$1 = "<div></div>";
const $setup$2 = [[]];
_shells({
	c: "c; ;<div></div>",
	c2: "c2;D l%;<span> </span><!><!>"
});
var text_area_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_error = _write_guard($scope0_reason, 1), $ui__input_error = _unfilled_if($scope0_reason, 1), $fg__input_actions = _filled_guard($scope0_reason, 2), $cg__input_error = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<div>");
	_if(() => {
		if (input.error) {
			const $scope1_id = _scope_id();
			_html(`<span>${_text_mark($scope1_id, "a", input.error, $wg__input_error, $scope0_reason, 1)}</span>`);
			_dynamic_tag($scope1_id, "b", input.actions, {}, 2, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2);
			$cg__input_error && _patch_render($scope1_id, "c0");
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "c1");
			_scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, $wg__input_error, 1, 0, 0, ["c2"], $scope0_reason, 1);
	_html(`</div>${_el_mark($scope0_id, "a", $wg__input_error)}`);
	$fg__input_actions && $cg__input_error && _patch_render($scope0_id, "c1", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 1) && ($ui__input_error || _unfilled_if($scope0_reason, 2)) && input.actions }) || $fg__input_actions && $ui__input_error && _patch_write($scope0_id, "xe", input.actions, !_server_guard($scope0_reason, 2));
});

// tags/field.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=mark>mark</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)(" b");
const $setup$1 = [
	[],
	["b1"],
	["a>", $setup$2]
];
_shells({
	b0: "b0",
	b: [$setup$1, `;${((_w0) => `/${_w0}& b`)(" b")};${((_w0) => `${_w0}<button class=mark>mark</button>`)($template$1)}`]
});
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_error = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $actions_content__subscribers = /* @__PURE__ */ new Set();
	_set_scope_reason($uf__input_error << 1 | $uf__input_error << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	text_area_default({
		error: input.error,
		actions: attrTag({ content: _content_resume("b0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<button>send</button>${_el_mark($scope1_id, "a")}`);
			_subscribe($actions_content__subscribers, _scope($scope1_id, {}));
		}, $scope0_id) })
	});
	_patch_child_end();
	_html(`<button class=mark>mark</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b1");
	_scope($scope0_id, {
		B1: $actions_content__subscribers,
		a: _existing_scope($childScope)
	});
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}& b`)($walks, $walks)};${((_w0, _w1) => `${_w0}${_w1}<button class=toggle>toggle</button>`)($template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let error = void 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	field_default({ error });
	_patch_child_end();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	field_default({ error: input.error });
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", error);
	_scope($scope0_id, {
		g: error,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
}, 1);
