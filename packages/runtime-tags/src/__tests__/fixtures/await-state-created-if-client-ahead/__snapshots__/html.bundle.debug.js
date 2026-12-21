// lazy.marko
var lazy_default = _template("__tests__/lazy.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<button class=child>${_text_mark($scope0_id, "#text/1", input.label, _write_guard($scope0_reason, 0))}:${_text_mark($scope0_id, "#text/2", count, 2)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/lazy.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/lazy.marko", 0, { count: "1:6" });
});

// template.marko
const $Lazy_withLoadAssets = withLoadAssets(() => lazy_default, "__tests__/lazy.marko", flush, "ready:__tests__/lazy.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	let n = 0;
	_html(`<button class=open>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			_await($scope1_id, "#text/0", Promise.resolve(n), (x) => {
				const $scope2_id = _scope_id();
				_set_scope_reason(2);
				const $childScope = _peek_scope_id();
				$Lazy_withLoadAssets({ label: input.label + x });
				_script($scope2_id, "__tests__/template.marko/effect/x#1", 0);
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {
					x,
					"#childScope/1": _existing_scope($childScope)
				}, "__tests__/template.marko", "5:4", { x: "5:10" }), "__tests__/template.marko/subscribe/input_label#2", 0);
				_write_guard($scope0_reason, 1) && _resume_branch($scope2_id);
			});
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, $wg__input_show);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_label: ($wg__input_show || $input_label__closures) && input.label,
		n,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		n: "2:6"
	});
}, 1);
