// tags/counter.marko
const $template = "<button>+</button><!><!>";
const $walks = " b%c";
const $setup$1 = [[], ["b0"]];
_shells({ b: "b !b0; b%;<button>+</button><!><!>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 10;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", _client_renders($scope0_reason, 0) ? 0 : input.content, { value: count });
	_script($scope0_id, "b0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b1", $fg__input_content && "e");
	_patch_let($scope0_id, "b2", count);
	_scope($scope0_id, {
		e: input.content,
		f: count
	}) || $fg__input_content && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<b> </b>";
const $setup = [
	[],
	["a6"],
	["b>", [[""]]],
	["c>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0, _w1) => ` b/${_w0}&/${_w1}&b`)($Label_content__walks, $walks)};${((_w0, _w1) => `<button>+</button>${_w0}${_w1}<!>`)($Label_content__template, $template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<button>+</button>${_el_mark($scope0_id, "a")}`);
	const Label = { content: _content("a0", ({ value }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__value = _write_guard($scope1_reason, 0);
		_html(`<b>${_text_mark($scope1_id, "a", input.show ? value : "-", $wg__input_show || $wg__value, (1 | $uf__input_show) << 1, 0)}</b>`);
		_unfilled_if($scope0_reason, 0) && $cg__input_show && _patch_subscribe($scope1_id, "a1");
		_patch_render($scope1_id, "a2", _filled_guard($scope0_reason, 0) && "^f", (1 | $uf__input_show) << 1, 0);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope1_id, {
			d: $wi__input_show && value,
			_: ($wi__input_show || _write_if($scope1_reason, 0)) && _scope_with_id($scope0_id)
		}), $cg__input_show && "a1", $wg__input_show || $wg__value);
		$wg__input_show || $wg__value || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	Label.content({ value: count });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "c", 1);
	counter_default({ content: _content_resume("a5", ({ value }) => {
		const $scope2_reason = _scope_reason(), $wg__value2 = _write_guard($scope2_reason, 0);
		const $scope2_id = _scope_id();
		_html(`<i>${_text_mark($scope2_id, "a", input.show ? value : "-", $wg__input_show || $wg__value2)}</i>`);
		_patch_render($scope2_id, "a3", _filled_guard($scope0_reason, 0) && "^f", (2 | $uf__input_show) << 1, 0);
		_subscribe($wi__input_show && $input_show__closures, _scope($scope2_id, {
			d: $wi__input_show && value,
			_: _scope_with_id($scope0_id),
			Ch: $wi__input_show && 1
		}), "a4", $wg__input_show || $wg__value2);
	}, $scope0_id) });
	_patch_child_end();
	_script($scope0_id, "a6");
	_patch_let($scope0_id, "a8", count);
	_scope($scope0_id, {
		f: input.show,
		g: count,
		h: $wi__input_show && $input_show__closures,
		b: _existing_scope($childScope),
		c: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.show, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a7", "f");
}, 1);
