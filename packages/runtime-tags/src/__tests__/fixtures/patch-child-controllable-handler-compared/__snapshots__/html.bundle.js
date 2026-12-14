// tags/counter/index.marko
const $template = "<!><!><button class=toggle>t</button>";
const $walks = "b%b b";
const $setup = [[], ["b3"]];
_shells({ b: "b !b3;b%b ;<!><!><button class=toggle>t</button>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onCount = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "a", count, 2)}</span><button class=add>+</button>${_el_mark($scope1_id, "b")}`);
			_script($scope1_id, "b0", 1, _filled_guard($scope0_reason, 0));
			_script($scope1_id, "b1");
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {
				c: count,
				d: input.onCount || void 0
			});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>t</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "b3");
	$fg__input_onCount && _patch_render($scope0_id, "b2", "e");
	_patch_let($scope0_id, "b4", open);
	_scope($scope0_id, {
		e: input.onCount,
		f: open
	}) || $fg__input_onCount && _patch_write($scope0_id, "xe", input.onCount, !_server_guard($scope0_reason, 0));
});

// template.marko
_shells({
	a: "a;E lDb%lb%;<main><h1> </h1><p>Last <!></p><pre id=log></pre><!></main>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let last = 0;
	const onCount = _resume_scoped((next) => {
		last = next;
	}, "a0", $scope0_id);
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1><p>Last ${_text_mark($scope0_id, "b", last, 2, 0, 0)}</p><pre id=log></pre>`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			counter_default({ onCount });
			_patch_child_end();
			!_client_guard($scope0_reason, 1) && _unfilled_if() && _patch_write($scope0_id, "wi", onCount);
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "c", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a1"], $scope0_reason, 1);
	_html("</main>");
	$ui__input_show && _patch_write($scope0_id, "wi", onCount, 1);
	_scope($scope0_id, { i: $ui__input_show && onCount });
}, 1);
