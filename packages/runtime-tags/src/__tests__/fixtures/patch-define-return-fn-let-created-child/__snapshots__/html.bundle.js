// tags/holder.marko
const $template = "<button class=call>call</button>";
const $walks = "0& b";
const $setup = [[], ["b3"]];
_shells({ b: "b !b3;0& ;<button class=call>call</button>" });
var holder_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_title = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Make = { content: _content("b1", ({ title }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_filled_guard($scope1_reason, 0) && _patch_write($scope1_id, "xc", title, !_server_guard($scope1_reason, 0));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "b0", $scope1_id);
		_scope($scope1_id, { c: title });
		return $return;
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $ui__input_title && 1);
	let fn = Make.content({ title: input.title });
	$ui__input_title && _var($scope0_id, "b", $childScope, "b2");
	_patch_child_end();
	let held = fn;
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "b3");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b4", held);
	_scope($scope0_id, {
		h: held,
		a: _existing_scope($childScope)
	});
});

// template.marko
_shells({
	a: "a;b%;<output id=out></output><!><!>",
	a1: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_title = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			holder_default({ title: input.title });
			_patch_child_end();
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	$fg__input_title && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0", "e");
	_scope($scope0_id, { e: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.title }) || $fg__input_title && $ui__input_show && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 1));
}, 1);
