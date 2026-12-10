// template.marko
const $Tree_content__walks = "b%c";
const $Tree_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Tree_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content__walks);
const $setup = [["#childScope/0>"]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko #childScope/0>;${((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($Tree_content__template)}`,
	"__tests__/template.marko_2*shell": `__tests__/template.marko_2*shell >>#childScope/0>;${/*@__PURE__*/ ((_w0) => `b0${_w0}& b b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=call>call</button><pre></pre>`)($Tree_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_childLabel = _updates_from($scope0_reason, 0), $cg__input_childLabel = _client_guard($scope0_reason, 0), $wi__input_childLabel = _write_if($scope0_reason, 0), $uf__input_label = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_childLabel__closures = new Set();
	_html("<output id=out></output>");
	const Tree = { content: _content("__tests__/template.marko_1*content", ({ depth, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__depth = _filled_guard($scope1_reason, 1), $fg__label = _filled_guard($scope1_reason, 2);
		$fg__depth && _patch_write($scope1_id, "PatchMarkedWrite:depth", depth, 1);
		$fg__label && _patch_write($scope1_id, "PatchMarkedWrite:label", label, !_server_guard($scope1_reason, 2));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + label + depth;
		}, "__tests__/template.marko_1/_return", $scope1_id);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason($uf__input_childLabel << 1 | $uf__input_childLabel << 5);
				const $childScope = _peek_scope_id($scope2_id, "#childScope/0", 0, _unfilled_if($uf__input_childLabel << 1, 0) && 1, $scope0_id);
				let fn = Tree.content({
					depth: depth - 1,
					label: input.childLabel
				});
				_filled_guard($uf__input_childLabel << 1, 0) && _patch_write($scope2_id, "PatchMarkedWrite:fn", fn, !_server_guard($uf__input_childLabel << 1, 0));
				_unfilled_if($uf__input_childLabel << 1, 0) && _var($scope2_id, "#scopeOffset/1", $childScope, "__tests__/template.marko_2_fn#4/var");
				_patch_child_end($childScope, $scope0_id);
				_html(`<button class=call>call</button>${_el_mark($scope2_id, "#button/2")}<pre></pre>${_el_mark($scope2_id, "#pre/3")}`);
				_script($scope2_id, "__tests__/template.marko_2_fn#4", 1, _filled_guard($uf__input_childLabel << 1, 0) && ($cg__input_childLabel ? 2 : 1));
				$cg__input_childLabel && _patch_render($scope2_id, "__tests__/template.marko_2_input_childLabel#0:3/subscribe");
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_childLabel__closures, _scope($scope2_id, {
					fn,
					_: $wi__input_childLabel && _scope_with_id($scope1_id),
					"#childScope/0": _existing_scope($childScope)
				}, "__tests__/template.marko", "4:4", { fn: "5:11" }), $cg__input_childLabel && "__tests__/template.marko_2_input_childLabel#0:3/subscribe");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope1_reason, 1);
		_patch_render($scope1_id, "__tests__/template.marko_1_depth#3_label#4/setup", (($fg__depth ? " depth" : "") + ($fg__label ? " label" : "")).slice(1), $scope1_reason, 0);
		_scope($scope1_id, {
			depth,
			label,
			_: $wi__input_childLabel && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", {
			depth: "2:16",
			label: "2:23"
		});
		return $return;
	}, $scope0_id) };
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Tree.content({
		depth: 1,
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, {
		"ClosureScopes:input_childLabel/5": $wi__input_childLabel && $input_childLabel__closures,
		"#childScope/0": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0, { input_childLabel: ["input.childLabel"] });
}, 1);
