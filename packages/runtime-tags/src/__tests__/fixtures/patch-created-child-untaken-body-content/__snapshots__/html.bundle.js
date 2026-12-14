// tags/wrap.marko
const $template$1 = "<div class=wrap><!></div>";
const $setup$1 = [[]];
_shells({ c: "c;D%;<div class=wrap><!></div>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div class=wrap>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// tags/child.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `${_w0}${_w1}<!><!>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `/${_w0}&/${_w1}&%c`)("D%l", "D%l");
const $setup = [
	[],
	[],
	["a>", $setup$1],
	["b>", $setup$1]
];
_shells({
	b5: "b5;D ;<p class=w> </p>",
	b3: "b3 b2!b0; D%c%;<button class=x><!> <!></button>",
	b: [$setup, `;${((_w0, _w1) => `/${_w0}&/${_w1}&%c`)("D%l", "D%l")};${((_w0, _w1) => `${_w0}${_w1}<!><!>`)($template$1, $template$1)}`],
	b6: "b6,<body><p>document</p></body>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $wg__input_label = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1), $wg__input_doc = _write_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $k__closures = /* @__PURE__ */ new Set();
	let k = input.start;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: _content("b3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<button class=x>${_text_mark($scope1_id, "b", k)} ${_text_mark($scope1_id, "c", input.label, $wg__input_label * 2, $scope0_reason, 1)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b0");
		$cg__input_label && _patch_render($scope1_id, "b1");
		_subscribe($k__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b1"), "b2");
	}, $scope0_id, 0) });
	_patch_child_end();
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	wrap_default({ content: _content("b5", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p class=w>${_text_mark($scope2_id, "a", input.label, $wg__input_label, $scope0_reason, 1)}</p>`);
		$cg__input_label && _patch_render($scope2_id, "b4");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope2_id, {
			_: $wi__input_label && _scope_with_id($scope0_id),
			Cj: $wi__input_label && 1
		}), $cg__input_label && "b4", $wg__input_label);
		$wg__input_label || _resume_branch($scope2_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_if(() => {
		if (input.doc) {
			const $scope3_id = _scope_id();
			_html("<body><p>document</p>"), _trailers("</body>");
			_write_if($scope0_reason, 2) && _scope($scope3_id, {});
			return 0;
		}
	}, $scope0_id, "c", 1, $wg__input_doc, 1, 0, 0, ["b6"], $scope0_reason, 2);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b7", k);
	_scope($scope0_id, {
		i: k,
		j: $wi__input_label && _unfilled_if($scope0_reason, 1) && $input_label__closures,
		k: $k__closures,
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
	$wg__input_doc || _resume_branch($scope0_id);
}, 1);

// template.marko
_shells({
	a: "a;D l%;<h1> </h1><!><!>",
	a2: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 2), $wi__input_show = _write_if($scope0_reason, 2), $fg__input_label = _filled_guard($scope0_reason, 1), $fg__input_start = _filled_guard($scope0_reason, 3), $cg__input_show = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<h1>${_text_mark($scope0_id, "a", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</h1>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 3) << 1 | _updates_from($scope0_reason, 1) << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({
				label: input.label,
				start: input.start
			});
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_client_guard($scope0_reason, 3) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a2"], $scope0_reason, 2);
	$fg__input_label && $cg__input_show && _patch_render($scope0_id, "a0", "e");
	$fg__input_start && $cg__input_show && _patch_render($scope0_id, "a1", "g");
	_scope($scope0_id, {
		e: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label,
		g: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 3)) && input.start
	}) || ($fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1)), $fg__input_start && $ui__input_show && _patch_write($scope0_id, "xg", input.start, !_server_guard($scope0_reason, 3)));
}, 1);
