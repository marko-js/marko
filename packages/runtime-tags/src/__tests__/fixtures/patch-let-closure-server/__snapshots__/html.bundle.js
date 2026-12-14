// tags/show-count.marko
const $template$1 = "<i> </i>";
const $setup$2 = [[]];
_shells({ c: "c;D ;<i> </i>" });
var show_count_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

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
	["a11"],
	["d>", $setup$1]
];
_shells({
	a9: "a9;b%;<!><!><!>",
	a: [$setup, `;${((_w0) => ` bDb%c%l/${_w0}&`)("D%l")};${((_w0) => `<button class=mode>mode</button><p>A <!> B <!></p>${_w0}`)($template)}`],
	a8: [[
		["a7"],
		["a2"],
		["a>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&%b D l`)("D l")};${/*@__PURE__*/ ((_w0) => `${_w0}<!><button class=inc> </button>`)($template$1)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_start__closures = /* @__PURE__ */ new Set();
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
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	frame_default({ content: _content("a9", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				let count = input.start;
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "a", 0);
				show_count_default({ value: count });
				_patch_child_end();
				_if(() => {
					if (count === 0) {
						const $scope3_id = _scope_id();
						_html("<b>zero</b>");
						_scope($scope3_id, {});
						return 0;
					}
				}, $scope2_id, "b", 1, 1, 0, 0, 1);
				_html(`<button class=inc>${_text_mark($scope2_id, "d", count)}</button>${_el_mark($scope2_id, "c")}`);
				_script($scope2_id, "a2");
				_script($scope2_id, "a3");
				_unfilled_if($scope0_reason, 2) && ($cg__input_start || $cg__input_show) && _patch_subscribe($scope2_id, "a4");
				_patch_render($scope2_id, "a5", _filled_guard($scope0_reason, 2) && "^^h");
				const $countChange = handler || void 0;
				_patch_let($scope2_id, "a6", count, $countChange, $scope0_reason, 2);
				_subscribe($handler3__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_start__closures, _scope($scope2_id, {
					f: count,
					_: _scope_with_id($scope1_id),
					g: $countChange,
					a: _existing_scope($childScope)
				}), $cg__input_start && "a4"), "a7");
				return 0;
			}
		}, $scope1_id, "a", 1, $wg__input_show, 1, 0, 0, ["a8"], $scope0_reason, 1);
		$cg__input_show && _patch_render($scope1_id, "a10");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_show && "a10", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_script($scope0_id, "a11");
	_patch_let($scope0_id, "a13", mode);
	_scope($scope0_id, {
		h: input.start,
		l: _write_if($scope0_reason, 0) && handler,
		n: _write_if($scope0_reason, 2) && $input_start__closures,
		o: $handler3__closures,
		m: _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_show__closures,
		d: _existing_scope($childScope2)
	}) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.start, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "a12", "h");
}, 1);
