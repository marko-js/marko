// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let $input_label__closures;
	let count = 0;
	const Wrap = { content: _content("__tests__/template.marko/content#5", ({ content }) => {
		const $scope3_id = _scope_id();
		const $scope3_reason = _scope_reason();
		_html(`<p>${_text_mark($scope3_id, "#text/0", count)}</p><div>`);
		_dynamic_tag($scope3_id, "#text/1", content, {}, 0, 0, 0);
		_html("</div>");
		_subscribe($count__closures, _scope($scope3_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), "__tests__/template.marko/subscribe/count#6");
	}, $scope0_id) };
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= new Set();
			const $if_content__n__closures = new Set();
			let n = 0;
			Wrap.content({ content: _content("__tests__/template.marko/content#1", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "#text/1", input.label, _write_guard($scope0_reason, 2))}:${_text_mark($scope2_id, "#text/2", n, 2)}</button>${_el_mark($scope2_id, "#button/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect#2");
				_subscribe($if_content__n__closures, _subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "8:4"), "__tests__/template.marko/subscribe/input_label#3"), "__tests__/template.marko/subscribe/n#4");
			}, $scope1_id) });
			_scope($scope1_id, {
				n,
				_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
				"ClosureScopes:n/9": $if_content__n__closures
			}, "__tests__/template.marko", "6:2", { n: "7:8" });
			_resume_branch($scope1_id);
			return 0;
		}
	}, $scope0_id, "#text/0", $wg__input_show, $wg__input_show);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && input.label,
		count,
		"ClosureScopes:count/8": $count__closures,
		"ClosureScopes:input_label/7": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		count: "1:6"
	});
}, 1);
