// tags/child.marko
_shells({ b: "b;D%lD%lD%;<div><!> a</div><span><!> a</span><p><!> a</p>" });
var child_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_name = _write_guard($scope0_reason, 1), $fg__input_name = _filled_guard($scope0_reason, 1), $fg__input_write = _filled_guard($scope0_reason, 2), $cg__input_name = _client_guard($scope0_reason, 1), $cg__input_write = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<div>${_text_mark($scope0_id, "a", input.name, $wg__input_name, $scope0_reason, 1)} a</div><span>${_text_mark($scope0_id, "b", input.name, $wg__input_name, $scope0_reason, 1)} a</span><p>${_text_mark($scope0_id, "c", input.name, $wg__input_name, $scope0_reason, 1)} a</p>`);
	_script($scope0_id, "b0", $wg__input_name, ($fg__input_name || $fg__input_write) && ($cg__input_name || $cg__input_write ? 2 : 1), (($fg__input_name ? " f" : "") + ($fg__input_write ? " g" : "")).slice(1), (!$cg__input_name || !$cg__input_write) && "b1", $scope0_reason, 0);
	_scope($scope0_id, {
		f: input.name,
		g: input.write
	}) || ($fg__input_name && _patch_write($scope0_id, "xf", input.name, !_server_guard($scope0_reason, 1)), $fg__input_write && _patch_write($scope0_id, "xg", input.write, !_server_guard($scope0_reason, 2)));
	$wg__input_name || _resume_branch($scope0_id);
});

// template.marko
_shells({ a: "a !a2; b b b b%;<button id=outer>Toggle Outer</button><button id=middle>Toggle Middle</button><button id=inner>Toggle Inner</button><pre></pre><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $showInner__closures = /* @__PURE__ */ new Set();
	let showOuter = true;
	let showMiddle = true;
	let showInner = true;
	const write = _resume_scoped(function(msg) {
		((el) => el())(_el_read_error).innerHTML += "\n" + msg;
	}, "a0", $scope0_id);
	_html(`<button id=outer>Toggle Outer</button>${_el_mark($scope0_id, "a")}<button id=middle>Toggle Middle</button>${_el_mark($scope0_id, "b")}<button id=inner>Toggle Inner</button>${_el_mark($scope0_id, "c")}<pre></pre>${_el_mark($scope0_id, "d")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html("<div>");
			_set_scope_reason(0);
			_patch_child(0);
			child_default({
				write,
				name: "Outer"
			});
			_patch_child_end();
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html("<div>");
					_set_scope_reason(0);
					_patch_child(1);
					child_default({
						write,
						name: "Middle"
					});
					_patch_child_end();
					_if(() => {
						{
							const $scope3_id = _scope_id();
							_set_scope_reason(0);
							_patch_child(2);
							child_default({
								write,
								name: "Inner"
							});
							_patch_child_end();
							_scope($scope3_id, {});
							return 0;
						}
					}, $scope2_id, "b");
					_html("</div>");
					_subscribe($showInner__closures, _scope($scope2_id, {}), "a1");
					return 0;
				}
			}, $scope1_id, "b", 1, 1, 0, 0, 1);
			_html("</div>");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "e", 1, 1, 0, 0, 1);
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "wi", write, 1);
	_patch_let($scope0_id, "a3", showOuter);
	_patch_let($scope0_id, "a4", showMiddle);
	_patch_let($scope0_id, "a5", showInner);
	_scope($scope0_id, {
		f: showOuter,
		g: showMiddle,
		h: showInner,
		i: write,
		k: $showInner__closures
	});
}, 1);
