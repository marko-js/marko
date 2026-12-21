// tags/counter/index.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/counter/index.marko": "__tests__/tags/counter/index.marko;b%;<!><!><!>",
	"__tests__/tags/counter/index.marko/shell#1": "__tests__/tags/counter/index.marko/shell#1 !__tests__/tags/counter/index.marko/effect#0;Db%l ;<span>Seen <!></span><button>+</button>"
});
var counter_default = _template("__tests__/tags/counter/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_onCount = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "#text/0", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/tags/counter/index.marko/effect#0");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/counter/index.marko/setup/input_onCount#3");
			const $countChange = input.onCount || void 0;
			_patch_let($scope1_id, "__tests__/tags/counter/index.marko/fill/count#2", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "PatchWrite:TagVariableChange:count", $countChange);
			_scope($scope1_id, {
				count,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/tags/counter/index.marko", "1:2", {
				count: "2:8",
				"TagVariableChange:count": ["countChange", "2:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/counter/index.marko/shell#1"], $scope0_reason, 0);
	$fg__input_onCount && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/counter/index.marko/setup/input_onCount#3", "input_onCount");
	_scope($scope0_id, { input_onCount: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.onCount }, "__tests__/tags/counter/index.marko", 0, { input_onCount: ["input.onCount"] }) || $fg__input_onCount && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_onCount", input.onCount, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<main><h1> </h1><p>First <!> Second <!></p>${_w0}${_w1}</main>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `E lDb%c%l/${_w0}&/${_w1}&l`)("b%c", "b%c");
const $setup = [
	[],
	[],
	["#childScope/3>", $setup$1],
	["#childScope/4>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0, _w1) => `E lDb%c%l/${_w0}&/${_w1}&l`)("b%c", "b%c")};${((_w0, _w1) => `<main><h1> </h1><p>First <!> Second <!></p>${_w0}${_w1}</main>`)($template$1, $template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_show = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let first = 0;
	let second = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><p>First ${_text_mark($scope0_id, "#text/1", first, 2, 0, 0)} Second ${_text_mark($scope0_id, "#text/2", second, 2, 0, 0)}</p>`);
	_set_scope_reason($uf__input_show << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	counter_default({
		show: input.show,
		onCount: _resume_scoped(function(next) {
			first = next;
		}, "__tests__/template.marko/fn/$onCount#0", $scope0_id)
	});
	_patch_child_end();
	_set_scope_reason($uf__input_show << 1);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/4", 1);
	counter_default({
		show: input.show,
		onCount: _resume_scoped(function(next) {
			second = next * 2;
		}, "__tests__/template.marko/fn/$onCount2#1", $scope0_id)
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		"#childScope/3": _existing_scope($childScope),
		"#childScope/4": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0);
}, 1);
