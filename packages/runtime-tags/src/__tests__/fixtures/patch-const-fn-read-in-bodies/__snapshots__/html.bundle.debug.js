// tags/counter.marko
const $template$1 = "<button class=inc> </button>";
const $walks$1 = " D l";
const $setup$1 = [[], ["__tests__/tags/counter.marko_0"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko_0; D ;<button class=inc> </button>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko_0");
	_patch_let($scope0_id, "__tests__/tags/counter.marko_0_n#2/fill", n);
	_scope($scope0_id, { n }, "__tests__/tags/counter.marko", 0, { n: "1:6" });
});

// template.marko
const $Show_content__walks = "b%c";
const $Show_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0, _w1) => `<!><!><!>${_w0}${_w1}`)($Show_content__template, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `b%b%b/${_w0}&/${_w1}&`)($Show_content__walks, $walks$1);
const $setup = [
	[["PatchAwaitBody:#text/1", "__tests__/template.marko_3*content"]],
	[],
	["#childScope/2>", [[""]]],
	["#childScope/3>", $setup$1]
];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D%b%;<b><!><!></b>",
	"__tests__/template.marko": [$setup, `;${((_w0, _w1) => `b%b%b/${_w0}&/${_w1}&`)($Show_content__walks, $walks$1)};${((_w0, _w1) => `<!><!><!>${_w0}${_w1}`)($Show_content__template, $template$1)}`],
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D l%;<span> </span><!><!>",
	"__tests__/template.marko_4*shell": "__tests__/template.marko_4*shell;D ;<em> </em>",
	"__tests__/template.marko_5*shell": "__tests__/template.marko_5*shell;D ;<i> </i>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $sg__input_a__OR__input_items = _server_guard($scope0_reason, 0), $wi__input_x = _write_if($scope0_reason, 4), $cg__input_x = _client_guard($scope0_reason, 4), $wg__input_a = _write_guard($scope0_reason, 2), $cg__input_a = _client_guard($scope0_reason, 2), $wg__input_value = _write_guard($scope0_reason, 5), $wg__input_x = _write_guard($scope0_reason, 4), $ui__input_a = _unfilled_if($scope0_reason, 2), $ui__input_items = _unfilled_if($scope0_reason, 3), $wi__input_items = _write_if($scope0_reason, 3), $sg__input_a = _server_guard($scope0_reason, 2), $fg__input_a = _filled_guard($scope0_reason, 2), $fg__input_x = _filled_guard($scope0_reason, 4), $cg__input_items = _client_guard($scope0_reason, 3), $wi__input_a = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $f2__closures = new Set();
	const $input_x__closures = new Set();
	$fg__input_a && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_a", input.a, !$sg__input_a);
	const f = _bind_resume(function() {
		return input.a;
	}, "__tests__/template.marko_0/f", $scope0_id);
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $ui__input_x = _unfilled_if($scope0_reason, 4), $fg__input_a__OR__input_items = _filled_guard($scope0_reason, 0), $ui__input_a__OR__input_items = _unfilled_if($scope0_reason, 0), $fg__input_items = _filled_guard($scope0_reason, 3);
		$fg__input_items && _unfilled_if($scope0_reason, 2) && _patch_write($scope1_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 3));
		const v = input.a + item;
		$fg__input_a__OR__input_items && $ui__input_x && _patch_write($scope1_id, "PatchMarkedWrite:v", v, !$sg__input_a__OR__input_items);
		const g = _bind_resume(function() {
			return v;
		}, "__tests__/template.marko_1/g", $scope1_id);
		$fg__input_a__OR__input_items && $ui__input_x && _patch_write($scope1_id, "PatchMarkedWrite:g", g, !$sg__input_a__OR__input_items);
		_html(`<span>${_text_mark($scope1_id, "#text/0", f(), $wg__input_a, $scope0_reason, 2)}</span>`);
		_if(() => {
			if (input.x) {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "#text/0", g(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
				_client_guard($scope0_reason, 0) && _patch_render($scope4_id, "__tests__/template.marko_4_g#1:6/setup");
				_scope($scope4_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:4");
				return 0;
			}
		}, $scope1_id, "#text/1", 1, $wg__input_x, 1, 0, 0, ["__tests__/template.marko_4*shell"], $scope0_reason, 4);
		$fg__input_a__OR__input_items && $cg__input_x && _patch_render($scope1_id, "__tests__/template.marko_4_g#1:6/setup", "g");
		$cg__input_x && _patch_render($scope1_id, "__tests__/template.marko_1_input_x#0:8/setup");
		$cg__input_a && _patch_render($scope1_id, "__tests__/template.marko_1_f#0:10/setup");
		_patch_render($scope1_id, "__tests__/template.marko_1_input_a#0:6_item#3/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_a" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			item: $wi__input_a && $ui__input_a__OR__input_items && item,
			v: $wi__input_x && ($ui__input_x || $ui__input_a__OR__input_items) && v,
			g: $wi__input_x && ($ui__input_x || $ui__input_a__OR__input_items) && g,
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", {
			item: "2:6",
			v: "3:10",
			g: "4:10"
		});
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 3);
	_await($scope0_id, "#text/1", input.value, (v) => {
		const $scope3_id = _scope_id();
		_html(`<b>${_text_mark($scope3_id, "#text/0", v, $wg__input_value, $scope0_reason, 5)}${_text_mark($scope3_id, "#text/1", f(), $wg__input_a * 2, $scope0_reason, 2)}</b>`);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope3_id, "__tests__/template.marko_3_f#0:10/subscribe", $cg__input_a);
		_subscribe(_unfilled_if($scope0_reason, 2) && $f2__closures, _scope($scope3_id, {}, "__tests__/template.marko", "8:2"), $cg__input_a && "__tests__/template.marko_3_f#0:10/subscribe", $wg__input_a || $wg__input_value);
		$wg__input_a || $wg__input_value || _resume_branch($scope3_id);
	}, 1, 0, 1, 0, $scope0_reason, 5);
	const Show = { content: _content("__tests__/template.marko_2*content", ({ v }) => {
		const $scope2_id = _scope_id(), $ui__input_x2 = _unfilled_if($scope0_reason, 4);
		const $scope2_reason = _scope_reason(), $ui__v = _unfilled_if($scope2_reason, 0), $sg__v = _server_guard($scope2_reason, 0), $fg__v = _filled_guard($scope2_reason, 0);
		$fg__v && $ui__input_x2 && _patch_write($scope2_id, "PatchMarkedWrite:v", v, !$sg__v);
		const h = _bind_resume(function() {
			return v;
		}, "__tests__/template.marko_2/h", $scope2_id);
		_if(() => {
			if (input.x) {
				const $scope5_id = _scope_id();
				_html(`<i>${_text_mark($scope5_id, "#text/0", h(), _write_guard($scope2_reason, 0), $scope2_reason, 0)}</i>`);
				_client_guard($scope2_reason, 0) && _patch_render($scope5_id, "__tests__/template.marko_5_h#2:4/setup");
				_scope($scope5_id, { _: _write_if($scope2_reason, 0) && _scope_with_id($scope2_id) }, "__tests__/template.marko", "11:4");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, $wg__input_x, 1, 0, 0, ["__tests__/template.marko_5*shell"], $scope0_reason, 4);
		$fg__v && $cg__input_x && _patch_render($scope2_id, "__tests__/template.marko_5_h#2:4/setup", "h");
		$cg__input_x && _patch_render($scope2_id, "__tests__/template.marko_2_input_x#0:8/subscribe");
		$wi__input_x && _subscribe($ui__input_x2 && $input_x__closures, _scope($scope2_id, {
			v: ($ui__input_x2 || $ui__v) && v,
			h: ($ui__input_x2 || $ui__v) && h,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "9:2", {
			v: "9:16",
			h: "10:10"
		}), $cg__input_x && "__tests__/template.marko_2_input_x#0:8/subscribe", $wg__input_x) || $fg__v && $ui__input_x2 && _patch_write($scope2_id, "PatchMarkedWrite:h", h, !$sg__v);
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/2", 0);
	Show.content({ v: input.a });
	_patch_child_end();
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/3", 1);
	counter_default({});
	_patch_child_end();
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "__tests__/template.marko_1_input_a#0:6/setup", "input_a");
	$fg__input_x && $cg__input_items && _patch_render($scope0_id, "__tests__/template.marko_1_input_x#0:8/setup", "input_x");
	$fg__input_a && $cg__input_items && _patch_render($scope0_id, "__tests__/template.marko_1_f#0:10/setup", "f");
	_scope($scope0_id, {
		input_a: $wi__input_items && (_unfilled_if($scope0_reason, 0) || $ui__input_a) && input.a,
		input_x: $wi__input_items && ($ui__input_items || _unfilled_if($scope0_reason, 4)) && input.x,
		f: $wi__input_items && ($ui__input_items || $ui__input_a) && f,
		"ClosureScopes:f/13": $wi__input_a && ($ui__input_a || $ui__input_items) && $f2__closures,
		"ClosureScopes:input_x/12": $wi__input_x && $input_x__closures,
		"#childScope/2": _existing_scope($childScope),
		"#childScope/3": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, {
		input_a: ["input.a"],
		input_x: ["input.x"],
		f: "1:8"
	}) || ($fg__input_x && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 4)), $fg__input_a && $ui__input_items && _patch_write($scope0_id, "PatchMarkedWrite:f", f, !$sg__input_a));
}, 1);
