// tags/counter/index.marko
const $template$1 = "<!><!><button class=toggle>t</button>";
const $walks$1 = "b%b b";
const $setup$1 = [[], ["__tests__/tags/counter/index.marko/effect#0"]];
_shells({ "__tests__/tags/counter/index.marko": "__tests__/tags/counter/index.marko !__tests__/tags/counter/index.marko/effect#0;b%b ;<!><!><button class=toggle>t</button>" });
var counter_default = _template("__tests__/tags/counter/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onCount = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "#text/0", count, 2)}</span><button class=add>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/tags/counter/index.marko/effect/input_onCount#1", 1, _filled_guard($scope0_reason, 0));
			_script($scope1_id, "__tests__/tags/counter/index.marko/effect#2");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/counter/index.marko/setup/input_onCount#4");
			_scope($scope1_id, {
				count,
				"TagVariableChange:count": input.onCount || void 0
			}, "__tests__/tags/counter/index.marko", "2:2", {
				count: "3:8",
				"TagVariableChange:count": ["countChange", "3:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/counter/index.marko/effect#0");
	$fg__input_onCount && _patch_render($scope0_id, "__tests__/tags/counter/index.marko/setup/input_onCount#4", "input_onCount");
	_patch_let($scope0_id, "__tests__/tags/counter/index.marko/fill/open#3", open);
	_scope($scope0_id, {
		input_onCount: input.onCount,
		open
	}, "__tests__/tags/counter/index.marko", 0, {
		input_onCount: ["input.onCount"],
		open: "1:6"
	}) || $fg__input_onCount && _patch_write($scope0_id, "PatchMarkedWrite:input_onCount", input.onCount, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = "<main><h1> </h1><p>Last <!></p><pre id=log></pre><!></main>";
const $walks = "E lDb%lb%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;E lDb%lb%;<main><h1> </h1><p>Last <!></p><pre id=log></pre><!></main>",
	"__tests__/template.marko/shell#1": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let last = 0;
	const onCount = _resume_scoped((next) => {
		last = next;
	}, "__tests__/template.marko/fn/$onCount#0", $scope0_id);
	_html(`<main><h1>${_text_mark($scope0_id, "#text/0", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><p>Last ${_text_mark($scope0_id, "#text/1", last, 2, 0, 0)}</p><pre id=log></pre>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			counter_default({ onCount });
			_patch_child_end();
			!_client_guard($scope0_reason, 1) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:onCount", onCount);
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "9:4");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#1"], $scope0_reason, 1);
	_html("</main>");
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:onCount", onCount, 1);
	_scope($scope0_id, { onCount: $ui__input_show && onCount }, "__tests__/template.marko", 0, { onCount: "2:8" });
}, 1);
