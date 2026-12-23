// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Card = { content: _content("__tests__/template.marko/content#1", ({ heading }) => {
		const $scope1_id = _scope_id();
		const $Card_content__heading__closures = new Set();
		const $scope1_reason = _scope_reason();
		const Title = { content: _content("__tests__/template.marko/content#4", ({ text }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason();
			_html(`<h2>${_text_mark($scope3_id, "#text/0", text, _write_guard($scope3_reason, 0))}</h2>`);
			_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "2:4");
		}, $scope1_id) };
		const Frame = { content: _content("__tests__/template.marko/content#2", ({ content }) => {
			const $scope2_id = _scope_id();
			const $scope2_reason = _scope_reason();
			_dynamic_tag($scope2_id, "#text/0", content, { text: heading }, 0, 0, 0);
		}, $scope1_id) };
		Frame.content({ content: Title });
	}, $scope0_id) };
	Card.content({ heading: "News" });
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "7:6" });
}, 1);
