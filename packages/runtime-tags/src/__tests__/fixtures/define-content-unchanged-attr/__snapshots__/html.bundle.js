// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	({ content: _content("a1", ({ heading }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const Title = { content: _content("a4", ({ text }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason();
			_html(`<h2>${_text_mark($scope3_id, "a", text, _write_guard($scope3_reason, 0))}</h2>`);
			_write_if($scope3_reason, 0) && _scope($scope3_id, {});
		}, $scope1_id) };
		({ content: _content("a2", ({ content }) => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_dynamic_tag($scope2_id, "a", content, { text: heading }, 0, 0, 0);
		}, $scope1_id) }).content({ content: Title });
	}, $scope0_id) }).content({ heading: "News" });
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "c", count)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, { d: count });
}, 1);
