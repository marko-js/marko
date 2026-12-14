// tags/child.marko
const $template = "<!><!><button class=pick> </button>";
const $walks = "b%0&b D l";
const $setup = [[], ["b7"]];
_shells({
	b: "b !b7;b%0&b D ;<!><!><button class=pick> </button>",
	b4: "b4 b9!b2; D ;<button class=row> </button>"
});
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of([{
		a: 1,
		b: 2
	}], ({ a, b: $temp_b }) => {
		const $scope1_id = _scope_id();
		let n = 0;
		const sum = _resume_scoped(() => a + $temp_b + n, "b0", $scope1_id);
		_html(`<button class=row>${_text_mark($scope1_id, "b", n)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "b2");
		_patch_write($scope1_id, "we", a, 1);
		_patch_write($scope1_id, "wf", $temp_b, 1);
		_patch_let($scope1_id, "b3", n);
		_scope($scope1_id, {
			e: a,
			f: $temp_b,
			g: n,
			i: sum
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b4", 0, 0);
	const Pick = { content: _content("b5", ({ ...all }) => {
		_scope_id();
		_scope_reason();
		return all.calc;
	}, $scope0_id) };
	let s = 0;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "b", 0, 1);
	let v = Pick.content({ calc: _resume_scoped(function() {
		return s + typeof v;
	}, "b1", $scope0_id) });
	_var($scope0_id, "c", $childScope, "b6");
	_patch_child_end();
	_html(`<button class=pick>${_text_mark($scope0_id, "e", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "b7");
	_patch_let($scope0_id, "b8", s);
	_scope($scope0_id, {
		i: s,
		j: v,
		b: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({ label: input.label });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_label && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.label }) || $fg__input_label && $ui__input_show && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 1));
}, 1);
