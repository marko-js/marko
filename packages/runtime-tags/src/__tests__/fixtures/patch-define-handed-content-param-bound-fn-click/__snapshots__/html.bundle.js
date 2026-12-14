// template.marko
const $Wrap_content__walks = "b%c";
const $Wrap_content__template = "<!><!><!>";
_shells({
	a1: "a1; b ;<button class=call>call</button><pre></pre>",
	a: `a a>;${((_w0) => `b/${_w0}&b`)($Wrap_content__walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($Wrap_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = /* @__PURE__ */ new Set();
	_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.title, !_server_guard($scope0_reason, 0));
	_html("<output id=out></output>");
	const Show = { content: _content("a1", ({ fn }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_patch_write($scope2_id, "xe", fn);
		_html(`<button class=call>call</button>${_el_mark($scope2_id, "a")}<pre></pre>${_el_mark($scope2_id, "b")}`);
		_script($scope2_id, "a2", 1, 1);
		_scope($scope2_id, { e: fn });
	}, $scope0_id, 0) };
	const Wrap = { content: _content("a3", ({ content }) => {
		const $scope1_id = _scope_id(), $ui__input_title = _unfilled_if($scope0_reason, 0);
		const $scope1_reason = _scope_reason(), $fg__content = _filled_guard($scope1_reason, 0);
		_dynamic_tag($scope1_id, "a", content, { fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "a0", $scope1_id) }, 1, 0, 0, $wg__input_title, $uf__input_title << 1, 0, 0, 0, $scope1_reason);
		_unfilled_if($scope0_reason, 0) && $cg__input_title && _patch_subscribe($scope1_id, "a4");
		_patch_render($scope1_id, "a5", ((_filled_guard($scope0_reason, 0) ? " ^d" : "") + ($fg__content ? " d" : "")).slice(1), $uf__input_title << 1, 0);
		_subscribe($ui__input_title && $input_title__closures, _scope($scope1_id, {
			d: $wi__input_title && $ui__input_title && content,
			_: _scope_with_id($scope0_id)
		}), $cg__input_title && "a4", $wg__input_title) || $fg__content && $ui__input_title && _patch_write($scope1_id, "xd", content, 1);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	Wrap.content({ content: Show });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.title,
		f: $wi__input_title && $input_title__closures,
		a: _existing_scope($childScope)
	});
}, 1);
