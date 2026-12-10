// tags/frame.marko
const $template = "<section><!></section>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<section><!></section>" });
var frame_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a8"],
	["d>", $setup$1]
];
_shells({
	a6: "a6;b%;<!><!><!>",
	a: [$setup, `;${((_w0) => ` bDb%c%l/${_w0}&`)("D%l")};${((_w0) => `<button class=mode>mode</button><p>A <!> B <!></p>${_w0}`)($template)}`],
	a5: "a5 a4!a2; D ;<button class=inc> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_show = _client_guard($scope0_reason, 0), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_show = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $handler3__closures = /* @__PURE__ */ new Set();
	const $input_show__closures = /* @__PURE__ */ new Set();
	let mode = "a";
	let lastA = 0;
	let lastB = 0;
	const handler = _resume_scoped((n) => {
		lastA = n;
	}, "a0", $scope0_id);
	_html(`<button class=mode>mode</button>${_el_mark($scope0_id, "a")}<p>A ${_text_mark($scope0_id, "b", lastA, 2, 0, 0)} B ${_text_mark($scope0_id, "c", lastB, 2, 0, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "d", 0);
	frame_default({ content: _content("a6", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				let count = 0;
				_html(`<button class=inc>${_text_mark($scope2_id, "b", count)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a2");
				const $countChange = handler || void 0;
				_patch_let($scope2_id, "a3", count, $countChange, 0, 0);
				_subscribe($handler3__closures, _scope($scope2_id, {
					c: count,
					_: _scope_with_id($scope1_id),
					d: $countChange
				}), "a4");
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a5"], $scope0_reason, 0);
		$cg__input_show && _patch_render($scope1_id, "a7");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a7", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_script($scope0_id, "a8");
	_patch_let($scope0_id, "a9", mode);
	_scope($scope0_id, {
		k: $wi__input_show && handler,
		m: $handler3__closures,
		l: $wi__input_show && _unfilled_if($scope0_reason, 0) && $input_show__closures,
		d: _existing_scope($childScope)
	});
}, 1);
