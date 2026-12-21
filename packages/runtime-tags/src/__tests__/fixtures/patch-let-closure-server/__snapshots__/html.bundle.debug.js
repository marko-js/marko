// tags/show-count.marko
const $template$2 = "<i> </i>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/show-count.marko": "__tests__/tags/show-count.marko;D ;<i> </i>" });
var show_count_default = _template("__tests__/tags/show-count.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/show-count.marko", 0);
});

// tags/frame.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/frame.marko": "__tests__/tags/frame.marko;D%;<section><!></section>" });
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {}, "__tests__/tags/frame.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=mode>mode</button><p>A <!> B <!></p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` bDb%c%l/${_w0}&`)("D%l");
const $setup = [
	[],
	["__tests__/template.marko/effect#2"],
	["#childScope/3>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => ` bDb%c%l/${_w0}&`)("D%l")};${((_w0) => `<button class=mode>mode</button><p>A <!> B <!></p>${_w0}`)($template$1)}`],
	"__tests__/template.marko/shell#10": [[
		["__tests__/template.marko/subscribe/handler#8"],
		["__tests__/template.marko/effect#5"],
		["#childScope/0>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&%b D l`)("D l")};${/*@__PURE__*/ ((_w0) => `${_w0}<!><button class=inc> </button>`)($template$2)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 2), $cg__input_show = _client_guard($scope0_reason, 1), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_start__closures = new Set();
	const $handler3__closures = new Set();
	const $input_show__closures = new Set();
	let mode = "a";
	let lastA = 0;
	let lastB = 0;
	const handler = mode === "a" ? _resume_scoped((n) => {
		lastA = n;
	}, "__tests__/template.marko/fn/$handler#0", $scope0_id) : _resume_scoped((n) => {
		lastB = n;
	}, "__tests__/template.marko/fn/$handler2#1", $scope0_id);
	_html(`<button class=mode>mode</button>${_el_mark($scope0_id, "#button/0")}<p>A ${_text_mark($scope0_id, "#text/1", lastA, 2, 0, 0)} B ${_text_mark($scope0_id, "#text/2", lastB, 2, 0, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/3", 1);
	frame_default({ content: _content("__tests__/template.marko/content#3", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.show) {
				const $scope2_id = _scope_id();
				let count = input.start;
				_set_scope_reason(2);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0);
				show_count_default({ value: count });
				_patch_child_end();
				_if(() => {
					if (count === 0) {
						const $scope3_id = _scope_id();
						_html("<b>zero</b>");
						_scope($scope3_id, {}, "__tests__/template.marko", "11:4");
						return 0;
					}
				}, $scope2_id, "#text/1", 1, 1, 0, 0, 1);
				_html(`<button class=inc>${_text_mark($scope2_id, "#text/3", count)}</button>${_el_mark($scope2_id, "#button/2")}`);
				_script($scope2_id, "__tests__/template.marko/effect#5");
				_script($scope2_id, "__tests__/template.marko/effect/count#6");
				_unfilled_if($scope0_reason, 2) && ($cg__input_start || $cg__input_show) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_start#7");
				_patch_render($scope2_id, "__tests__/template.marko/setup/input_start+handler#13", _filled_guard($scope0_reason, 2) && "^^input_start");
				const $countChange = handler || void 0;
				_patch_let($scope2_id, "__tests__/template.marko/fill/count#11", count, $countChange, $scope0_reason, 2);
				_subscribe($handler3__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_start__closures, _scope($scope2_id, {
					count,
					_: _scope_with_id($scope1_id),
					"TagVariableChange:count": $countChange,
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "8:2", {
					count: "9:8",
					"TagVariableChange:count": ["countChange", "9:8"]
				}), $cg__input_start && "__tests__/template.marko/subscribe/input_start#7"), "__tests__/template.marko/subscribe/handler#8");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, $wg__input_show, 1, 0, 0, ["__tests__/template.marko/shell#10"], $scope0_reason, 1);
		$cg__input_show && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_show#4");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), $cg__input_show && "__tests__/template.marko/subscribe/input_show#4", $wg__input_show);
		$wg__input_show || _resume_branch($scope1_id);
	}, $scope0_id, 0) });
	_patch_child_end();
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/mode#9", mode);
	_scope($scope0_id, {
		input_start: input.start,
		handler: _write_if($scope0_reason, 0) && handler,
		"ClosureScopes:input_start/13": _write_if($scope0_reason, 2) && $input_start__closures,
		"ClosureScopes:handler/14": $handler3__closures,
		"ClosureScopes:input_show/12": _write_if($scope0_reason, 1) && _unfilled_if($scope0_reason, 1) && $input_show__closures,
		"#childScope/3": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_start: ["input.start"],
		handler: "4:8"
	}) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_start", input.start, !_server_guard($scope0_reason, 2)) && $cg__input_show && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_start#12", "input_start");
}, 1);
